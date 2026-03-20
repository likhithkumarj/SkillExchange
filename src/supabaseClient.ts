import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qhvosyeaqueakdjdughl.supabase.co'
const supabaseKey = 'sb_publishable_K2MJa9F0bnF2SVe05nHXCQ_plTmKlbR'

export const supabase = createClient(supabaseUrl, supabaseKey)