import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const CDN_URL = process.env.NEXT_PUBLIC_CDN_URL!.replace(/\/$/, '');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const TARGETS = [
  { table: 'articles',     column: 'cover_image' },
  { table: 'khalifes',     column: 'photo' },
  { table: 'events',       column: 'cover_image' },
  { table: 'bibliotheque', column: 'cover_image' },
  { table: 'bibliotheque', column: 'file_url' },
];

async function main() {
  console.log(`🔄 Mise à jour des URLs → ${CDN_URL}\n`);

  for (const { table, column } of TARGETS) {
    const { data: rows, error } = await supabase
      .from(table)
      .select(`id, ${column}`)
      .not(column, 'is', null)
      .like(column, '/%');  // uniquement les chemins locaux commençant par /

    if (error) { console.log(`❌ ${table}.${column}: ${error.message}`); continue; }

    if (!rows?.length) { console.log(`⬜ ${table}.${column}: rien à mettre à jour`); continue; }

    console.log(`📋 ${table}.${column}: ${rows.length} enregistrement(s)`);

    for (const row of rows) {
      const oldPath: string = (row as any)[column];
      // /images/khalifes/bamba.jpg → https://cdn.../images/khalifes/bamba.jpg
      const newUrl = `${CDN_URL}${oldPath}`;

      const { error: updateError } = await supabase
        .from(table)
        .update({ [column]: newUrl })
        .eq('id', (row as any).id);

      if (updateError) {
        console.log(`  ❌ ${oldPath}: ${updateError.message}`);
      } else {
        console.log(`  ✅ ${oldPath} → ${newUrl}`);
      }
    }
  }

  console.log('\n✅ Terminé');
}

main().catch(e => { console.error(e); process.exit(1); });
