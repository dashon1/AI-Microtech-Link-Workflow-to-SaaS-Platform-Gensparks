#!/usr/bin/env bash
set -euo pipefail

PROJECT="creatorflow-studio"
echo "🚀 Setting up $PROJECT..."

# Create directory structure
mkdir -p apps/{web,mobile,api,admin}
mkdir -p packages/{shared,database,workflows,auth}
mkdir -p scripts docs

# Initialize Git
git init
cat > .gitignore << 'GITEOF'
node_modules/
.env
.env.local
.env.*.local
dist/
build/
.next/
.expo/
.DS_Store
*.log
coverage/
.turbo/
GITEOF

echo "✅ Directory structure created!"
echo "📦 Run: pnpm install"
echo "🗄️  Then: pnpm db:push"
echo "🚀 Finally: pnpm dev"
