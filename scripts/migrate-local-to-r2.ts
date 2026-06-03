import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { readFileSync, readdirSync, statSync } from 'fs';
import { join, relative, extname } from 'path';
import { lookup as mimeLookup } from 'mime-types';

// ── Config ────────────────────────────────────────────────────────────────────

const CDN_URL = process.env.NEXT_PUBLIC_CDN_URL!.replace(/\/$/, '');
const R2_BUCKET = process.env.R2_BUCKET_NAME!;
const PUBLIC_DIR = join(process.cwd(), 'public');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

const r2 = new S3Client({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT!,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

// ── Tables à mettre à jour ────────────────────────────────────────────────────

const TARGETS = [
  { table: 'articles',     column: 'cover_image' },
  { table: 'khalifes',     column: 'photo' },
  { table: 'events',       column: 'cover_image' },
  { table: 'bibliotheque', column: 'cover_image' },
  { table: 'bibliotheque', column: 'file_url' },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function walkDir(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...walkDir(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function localPathToR2Key(absolutePath: string): string {
  // C:/…/public/images/khalifes/bamba.jpg → images/khalifes/bamba.jpg
  return relative(PUBLIC_DIR, absolutePath).replace(/\\/g, '/');
}

function localPathToDbPath(absolutePath: string): string {
  // images/khalifes/bamba.jpg → /images/khalifes/bamba.jpg
  return '/' + localPathToR2Key(absolutePath);
}

// ── Upload files to R2 ────────────────────────────────────────────────────────

async function uploadAll(files: string[]) {
  console.log(`\n📤 Upload de ${files.length} fichier(s) vers R2...\n`);

  for (const file of files) {
    const r2Key = localPathToR2Key(file);
    const contentType = (mimeLookup(extname(file)) || 'application/octet-stream') as string;

    try {
      process.stdout.write(`  ↑ ${r2Key} ... `);
      const buffer = readFileSync(file);
      await r2.send(new PutObjectCommand({
        Bucket: R2_BUCKET,
        Key: r2Key,
        Body: buffer,
        ContentType: contentType,
        CacheControl: 'public, max-age=31536000',
      }));
      console.log('✅');
    } catch (err: any) {
      console.log(`❌ ${err.message}`);
    }
  }
}

// ── Update database URLs ──────────────────────────────────────────────────────

async function updateDatabase(files: string[]) {
  console.log('\n🗄️  Mise à jour des URLs en base de données...\n');

  // Build map: /images/khalifes/bamba.jpg → https://cdn.../images/khalifes/bamba.jpg
  const urlMap = new Map<string, string>();
  for (const file of files) {
    const dbPath = localPathToDbPath(file);
    const r2Key = localPathToR2Key(file);
    urlMap.set(dbPath, `${CDN_URL}/${r2Key}`);
  }

  for (const { table, column } of TARGETS) {
    const { data: rows, error } = await supabase
      .from(table)
      .select(`id, ${column}`)
      .not(column, 'is', null);

    if (error) {
      console.log(`  ❌ ${table}.${column}: ${error.message}`);
      continue;
    }

    const toUpdate = (rows || []).filter((r: any) => urlMap.has(r[column]));

    if (toUpdate.length === 0) {
      console.log(`  ⬜ ${table}.${column}: rien à mettre à jour`);
      continue;
    }

    console.log(`  📋 ${table}.${column}: ${toUpdate.length} enregistrement(s)`);

    for (const row of toUpdate) {
      const oldUrl: string = (row as any)[column];
      const newUrl = urlMap.get(oldUrl)!;

      const { error: updateError } = await supabase
        .from(table)
        .update({ [column]: newUrl })
        .eq('id', (row as any).id);

      if (updateError) {
        console.log(`    ❌ id=${row.id}: ${updateError.message}`);
      } else {
        console.log(`    ✅ ${oldUrl} → ${newUrl}`);
      }
    }
  }
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  console.log('🚀 Migration images locales → Cloudflare R2');
  console.log(`   Source : ${PUBLIC_DIR}/images`);
  console.log(`   Dest   : ${CDN_URL}`);

  const imagesDir = join(PUBLIC_DIR, 'images');
  const files = walkDir(imagesDir);

  await uploadAll(files);
  await updateDatabase(files);

  console.log('\n✅ Migration terminée !');
  console.log('   Les anciennes images dans public/ peuvent être supprimées si tout fonctionne.');
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
