#!/bin/bash

# setup-neon.sh
# Automated setup script untuk Neon PostgreSQL

echo "🚀 School Management System - Neon PostgreSQL Setup"
echo "=================================================="
echo ""

# Check Node.js
echo "📋 Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found! Please install Node.js from https://nodejs.org/"
    exit 1
fi
echo "✅ Node.js $(node -v) found"

# Check npm
echo "📋 Checking npm..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found!"
    exit 1
fi
echo "✅ npm $(npm -v) found"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi
echo "✅ Dependencies installed"

# Setup .env
echo ""
echo "⚙️  Setting up .env file..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Created .env file from template"
else
    echo "⚠️  .env file already exists (skipping)"
fi

# Create database schema
echo ""
echo "🗄️  Creating database schema..."
echo "📍 Connection: postgresql://neondb_owner:***@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb"

if command -v psql &> /dev/null; then
    psql 'postgresql://neondb_owner:npg_5sNpLWPb2oCv@ep-young-violet-a4hljt4l-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require' -f neon-schema.sql
    if [ $? -eq 0 ]; then
        echo "✅ Database schema created successfully"
    else
        echo "⚠️  Schema creation failed - you may need to run it manually"
    fi
else
    echo "⚠️  psql not found - please create schema manually:"
    echo "   1. Go to https://console.neon.tech"
    echo "   2. Open SQL Editor"
    echo "   3. Copy-paste contents of neon-schema.sql"
    echo "   4. Execute"
fi

# Test connection
echo ""
echo "🧪 Testing database connection..."
npm run test-neon

# Show next steps
echo ""
echo "✅ Setup completed!"
echo ""
echo "📝 Next steps:"
echo "   1. npm run start-neon          # Start server"
echo "   2. Open http://localhost:3000  # Access app"
echo "   3. Login with admin/admin123"
echo ""
echo "📚 Documentation:"
echo "   - NEON_SETUP_GUIDE.md"
echo "   - MIGRATION_SUMMARY.md"
echo ""
