import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zjduxomkwlxbfszotzbn.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpqZHV4b21rd2x4YmZzem90emJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAxNTE2MDAsImV4cCI6MjA3NTcyNzYwMH0.dfO4COi4P1OMGN4DECDz226etKT9mp3NdWRvx41--fQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);