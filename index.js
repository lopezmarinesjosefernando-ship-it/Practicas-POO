import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jixqyzpjtxkklukqpqjb.supabase.co'
const supabaseKey = 'sb_publishable_CU166zH_x5r9fA6P-zAk0g_o3u9gd_X'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()