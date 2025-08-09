import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  // Tidak melempar error agar app tetap build; akses Supabase akan gagal jika dipakai tanpa env
  // console.warn('SUPABASE env tidak terkonfigurasi. Set VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY')
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '')
