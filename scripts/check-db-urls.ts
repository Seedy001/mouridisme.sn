import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

const TARGETS = [
  { table: 'articles',     column: 'cover_image' },
  { table: 'khalifes',     column: 'photo' },
  { table: 'events',       column: 'cover_image' },
  { table: 'bibliotheque', column: 'cover_image' },
  { table: 'bibliotheque', column: 'file_url' },
  { table: 'khassidas',    column: 'pdf_url' },
  { table: 'media',        column: 'file_path' },
];

async function main() {
  for (const { table, column } of TARGETS) {
    const { data, error } = await supabase
      .from(table)
      .select(`id, ${column}`)
      .not(column, 'is', null)
      .limit(5);

    if (error) {
      console.log(`\n❌ ${table}.${column}: ${error.message}`);
      continue;
    }

    const nonEmpty = (data || []).filter((r: any) => r[column]);
    if (nonEmpty.length === 0) {
      console.log(`\n⬜ ${table}.${column}: vide`);
    } else {
      console.log(`\n✅ ${table}.${column} (${nonEmpty.length} exemples):`);
      nonEmpty.forEach((r: any) => console.log(`   → "${r[column]}"`));
    }
  }
}

main();
