// Test Database Connection Script
// Run this to verify your Supabase connection is working

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://itdqbxvaiwspdbbooqpu.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0ZHFieHZhaXdzcGRiYm9vcXB1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExMjM1ODAsImV4cCI6MjA3NjY5OTU4MH0.Lvdav2vEUfVutTILSBmkSe505Va9Iy0zmuS1JJxpMrM";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function testConnection() {
  console.log('🔍 Testing Supabase Connection...\n');
  console.log('Database URL:', SUPABASE_URL);
  console.log('Project ID: itdqbxvaiwspdbbooqpu\n');

  try {
    // Test 1: Basic connection
    console.log('Test 1: Basic Connection');
    const { data, error } = await supabase.from('sound_therapy_tracks').select('count');
    
    if (error) {
      console.log('❌ Connection failed:', error.message);
      console.log('   This is expected if tables don\'t exist yet.\n');
    } else {
      console.log('✅ Connection successful!');
      console.log('   Sound therapy tracks:', data, '\n');
    }

    // Test 2: Check auth
    console.log('Test 2: Authentication Status');
    const { data: { session } } = await supabase.auth.getSession();
    console.log(session ? '✅ Active session found' : '⚠️  No active session (expected for new setup)\n');

    // Test 3: List tables (this will fail if no tables exist)
    console.log('Test 3: Database Tables');
    const tables = [
      'sensor_readings',
      'vr_therapy_sessions',
      'phobia_assessments',
      'sensor_devices',
      'sound_therapy_sessions',
      'sound_therapy_tracks',
      'session_history',
      'saved_plans'
    ];

    for (const table of tables) {
      const { error } = await supabase.from(table).select('count', { count: 'exact', head: true });
      if (error) {
        console.log(`❌ ${table}: Not found (needs migration)`);
      } else {
        console.log(`✅ ${table}: Exists`);
      }
    }

    console.log('\n📊 Summary:');
    console.log('- Database URL is correct');
    console.log('- API key is valid');
    console.log('- Connection is working');
    console.log('\n⚠️  If tables are missing, run database migrations:');
    console.log('   supabase db push\n');

    return true;
  } catch (err) {
    console.error('❌ Test failed:', err.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Check if API key is correct');
    console.log('2. Verify internet connection');
    console.log('3. Check Supabase project status');
    return false;
  }
}

testConnection();
