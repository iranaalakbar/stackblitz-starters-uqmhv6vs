import { createClient } from '@supabase/supabase-js'

// Твои данные уже вписаны сюда:
const supabaseUrl = 'https://nucxllkmimbnalmfnble.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im51Y3hsbGttaW1ibmFsbWZuYmxlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA4ODE3NDAsImV4cCI6MjA4NjQ1Nzc0MH0.42Xx5WFZ_afw2sna7_yr1WQ9gh_XayZRrXGVuZl-TFc'

export const supabase = createClient(supabaseUrl, supabaseKey)
