import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

// ── Config ────────────────────────────────────────────────────────────────────

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const SUPABASE_STORAGE_BASE = `${SUPABASE_URL}/storage/v1/object/public/media/`;

const R2_ENDPOINT = process.env.R2_ENDPOINT!;
const R2_BUCKET = process.env.R2_BUCKET_NAME!;
const CDN_URL = process.env.NEXT_PUBLIC_CDN_URL!;

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const r2 = new S3Client({
  region: 'auto',
  endpoint: R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

// ── Tables à migrer ───────────────────────────────────────────────────────────

const TARGETS = [
  { table: 'articles',     column: 'cover_image' },
  { table: 'khalifes',     column: 'photo' },
  { table: 'events',       column: 'cover_image' },
  { table: 'bibliotheque', column: 'cover_image' },
  { table: 'bibliotheque', column: 'file_url' },
  { table: 'khassidas',    column: 'pdf_url' },
  { table: 'khassidas',    column: 'audio_url' },
  { table: 'media',        column: 'file_path' },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function isSupabaseUrl(url: string): boolean {
  return url.startsWith(SUPABASE_STORAGE_BASE);
}

function extractPath(url: string): string {
  return url.replace(SUPABASE_STORAGE_BASE, '');
}

function toR2Url(path: string): string {
  const base = CDN_URL.endsWith('/') ? CDN_URL.slice(0, -1) : CDN_URL;
  return `${base}/${path}`;
}

async function downloadFile(url: string): Promise<{ buffer: Buffer; contentType: string }> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} pour ${url}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  const contentType = res.headers.get('content-type') || 'application/octet-stream';
  return { buffer, contentType };
}

async function uploadToR2(path: string, buffer: Buffer, contentType: string): Promise<void> {
  await r2.send(new PutObjectCommand({
    Bucket: R2_BUCKET,
    Key: path,
    Body: buffer,
    ContentType: contentType,
    CacheControl: 'public, max-age=31536000',
  }));
}

// ── Migration ─────────────────────────────────────────────────────────────────

async function migrateTable(table: string, column: string) {
  console.log(`\n📋 ${table}.${column}`);

  const { data: rows, error } = await supabase
    .from(table)
    .select(`id, ${column}`)
    .not(column, 'is', null);

  if (error) {
    console.error(`  ❌ Erreur lecture: ${error.message}`);
    return;
  }

  const toMigrate = (rows || []).filter((r: any) => {
    const val = r[column];
    return val && isSupabaseUrl(val);
  });

  console.log(`  ${toMigrate.length} fichier(s) à migrer`);

  for (const row of toMigrate) {
    const oldUrl: string = (row as any)[column];
    const path = extractPath(oldUrl);
    const newUrl = toR2Url(path);

    try {
      process.stdout.write(`  ↑ ${path} ... `);
      const { buffer, contentType } = await downloadFile(oldUrl);
      await uploadToR2(path, buffer, contentType);

      const { error: updateError } = await supabase
        .from(table)
        .update({ [column]: newUrl })
        .eq('id', (row as any).id);

      if (updateError) throw new Error(updateError.message);

      console.log('✅');
    } catch (err: any) {
      console.log(`❌ ${err.message}`);
    }
  }
}

async function main() {
  console.log('🚀 Migration Supabase Storage → Cloudflare R2');
  console.log(`   Source : ${SUPABASE_STORAGE_BASE}`);
  console.log(`   Dest   : ${CDN_URL}`);
  console.log(`   Bucket : ${R2_BUCKET}`);

  for (const { table, column } of TARGETS) {
    await migrateTable(table, column);
  }

  console.log('\n✅ Migration terminée');
}

main().catch((err) => {
  console.error('Fatal:', err);
  process.exit(1);
});
