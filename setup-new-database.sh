#!/bin/bash

# Auravixia Therapy 2 - New Database Setup Script
# This script helps you set up the new Supabase database

echo "🏥 Auravixia Therapy 2 - Database Setup"
echo "========================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Supabase CLI is installed
if ! command -v supabase &> /dev/null; then
    echo -e "${YELLOW}⚠️  Supabase CLI not found${NC}"
    echo "Installing Supabase CLI..."
    npm install -g supabase
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Supabase CLI installed successfully${NC}"
    else
        echo -e "${RED}❌ Failed to install Supabase CLI${NC}"
        echo "Please install manually: npm install -g supabase"
        exit 1
    fi
fi

echo ""
echo "📋 Step 1: Get your API keys"
echo "----------------------------"
echo "1. Go to: https://itdqbxvaiwspdbbooqpu.supabase.co"
echo "2. Navigate to Settings → API"
echo "3. Copy your 'anon public' key"
echo ""
read -p "Enter your anon public key: " ANON_KEY

if [ -z "$ANON_KEY" ]; then
    echo -e "${RED}❌ Anon key is required${NC}"
    exit 1
fi

echo ""
echo "📝 Step 2: Updating configuration files..."
echo "-------------------------------------------"

# Update .env file
if [ -f ".env" ]; then
    sed -i.bak "s|VITE_SUPABASE_PUBLISHABLE_KEY=.*|VITE_SUPABASE_PUBLISHABLE_KEY=\"$ANON_KEY\"|g" .env
    echo -e "${GREEN}✅ Updated .env file${NC}"
else
    echo -e "${RED}❌ .env file not found${NC}"
    exit 1
fi

# Update client.ts file
if [ -f "src/integrations/supabase/client.ts" ]; then
    sed -i.bak "s|const SUPABASE_PUBLISHABLE_KEY = .*|const SUPABASE_PUBLISHABLE_KEY = \"$ANON_KEY\";|g" src/integrations/supabase/client.ts
    echo -e "${GREEN}✅ Updated client.ts file${NC}"
else
    echo -e "${RED}❌ client.ts file not found${NC}"
    exit 1
fi

echo ""
echo "🔗 Step 3: Linking to Supabase project..."
echo "------------------------------------------"
supabase link --project-ref itdqbxvaiwspdbbooqpu

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Successfully linked to Supabase project${NC}"
else
    echo -e "${RED}❌ Failed to link to Supabase project${NC}"
    echo "You may need to login first: supabase login"
    exit 1
fi

echo ""
echo "🗄️  Step 4: Running database migrations..."
echo "-------------------------------------------"
supabase db push

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Database migrations completed${NC}"
else
    echo -e "${YELLOW}⚠️  Migration failed or already applied${NC}"
    echo "You can manually run migrations from the Supabase SQL Editor"
fi

echo ""
echo "🎵 Step 5: Initializing default sound therapy tracks..."
echo "--------------------------------------------------------"

# Create SQL file for default data
cat > /tmp/init_data.sql << 'EOF'
-- Insert default sound therapy tracks
INSERT INTO public.sound_therapy_tracks (modality, title, description, duration_seconds, file_url) VALUES
('binaural_beats', 'Deep Focus Binaural Beats', 'Enhance concentration and mental clarity', 1800, '/audio/brainwave-genius-wave.mp3'),
('brainwave', 'Genius Wave Activation', 'Activate your superbrain potential', 1800, '/audio/brainwave-genius-wave.mp3'),
('brainwave', 'Headache Relief Frequency', 'Natural pain relief through brainwave entrainment', 1200, '/audio/brainwave-headache-relief.mp3'),
('guided_imagery_music', 'Peaceful Journey', 'Guided visualization with therapeutic music', 1800, '/audio/guided-imagery.mp3'),
('guided_meditation', 'Mindful Relaxation', 'Deep meditation for stress relief', 1800, '/audio/guided-meditation.mp3'),
('mantra', 'Sacred Mantras', 'Traditional healing mantras', 1800, '/audio/guided-meditation.mp3'),
('rhythm_stabilizer', 'Rhythmic Balance', 'Stabilizing rhythmic patterns', 1800, '/audio/guided-meditation.mp3'),
('solfeggio', '528Hz Love Frequency', 'Ancient healing frequency for transformation', 1800, '/audio/solfeggio-frequencies.mp3'),
('sound_bath', 'Crystal Bowl Sound Bath', 'Immersive healing sound experience', 1800, '/audio/sound-bath.mp3')
ON CONFLICT DO NOTHING;
EOF

supabase db execute --file /tmp/init_data.sql

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Default data initialized${NC}"
else
    echo -e "${YELLOW}⚠️  Could not initialize default data${NC}"
    echo "You can manually run the SQL from DATABASE_MIGRATION_GUIDE.md"
fi

echo ""
echo "🚀 Step 6: Deploying Edge Functions..."
echo "---------------------------------------"

# Deploy phobia assessment function
echo "Deploying phobia-assessment function..."
supabase functions deploy phobia-assessment
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ phobia-assessment deployed${NC}"
else
    echo -e "${YELLOW}⚠️  phobia-assessment deployment failed${NC}"
fi

# Deploy generate report function
echo "Deploying generate-report function..."
supabase functions deploy generate-report
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ generate-report deployed${NC}"
else
    echo -e "${YELLOW}⚠️  generate-report deployment failed${NC}"
fi

# Ask for Gemini API key for skin analysis
echo ""
read -p "Do you have a Gemini API key for skin analysis? (y/n): " HAS_GEMINI

if [ "$HAS_GEMINI" = "y" ] || [ "$HAS_GEMINI" = "Y" ]; then
    read -p "Enter your Gemini API key: " GEMINI_KEY
    if [ ! -z "$GEMINI_KEY" ]; then
        supabase secrets set GEMINI_API_KEY="$GEMINI_KEY"
        echo "Deploying skin-analysis function..."
        supabase functions deploy skin-analysis
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✅ skin-analysis deployed${NC}"
        else
            echo -e "${YELLOW}⚠️  skin-analysis deployment failed${NC}"
        fi
    fi
else
    echo -e "${YELLOW}⚠️  Skipping skin-analysis deployment${NC}"
    echo "You can deploy it later with: supabase functions deploy skin-analysis"
fi

echo ""
echo "✅ Setup Complete!"
echo "=================="
echo ""
echo "Next steps:"
echo "1. Install dependencies: npm install"
echo "2. Start development server: npm run dev"
echo "3. Visit http://localhost:8080"
echo "4. Create a test account and try the features"
echo ""
echo "📚 For detailed information, see DATABASE_MIGRATION_GUIDE.md"
echo ""
echo -e "${GREEN}🎉 Your new database is ready to use!${NC}"
