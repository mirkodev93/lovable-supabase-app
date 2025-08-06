import { createClient } from '@supabase/supabase-js';

const supabaseUrl = ' https://gwyxtvwehmttsarvlvmw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd3eXh0dndlaG10dHNhcnZsdm13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0OTEyMTIsImV4cCI6MjA3MDA2NzIxMn0.eSQGR5xoaepgEOQiximNdJJiR1tZ0fSMrzf-vtyx7DI';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);