#!/bin/bash
set -e

echo "Setting up new project from template..."

# Prompt for project name
read -p "Enter project name (kebab-case, e.g. my-app): " PROJECT_NAME

if [ -z "$PROJECT_NAME" ]; then
  echo "Error: Project name cannot be empty"
  exit 1
fi

# Update package.json name
if command -v jq &> /dev/null; then
  jq --arg name "$PROJECT_NAME" '.name = $name' package.json > package.json.tmp && mv package.json.tmp package.json
else
  sed -i.bak "s/\"name\": \"nextjs-crud-ai-template\"/\"name\": \"$PROJECT_NAME\"/" package.json && rm -f package.json.bak
fi

# Create PROJECT.md
cat > PROJECT.md << EOF
# $PROJECT_NAME

## What This Does
[Describe your project here]

## Data Model
[List your key entities and relationships]

## AI Features
[Describe AI capabilities this project uses]

## Status
In Development

## Environment
- Database: PostgreSQL (production) / SQLite (development)
- Auth: NextAuth.js
- AI: OpenAI / Anthropic
EOF

# Copy environment template
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example"
fi

# Initialize git if not already
if [ ! -d .git ]; then
  git init
  git add .
  git commit -m "Initial commit from nextjs-crud-ai-template"
fi

echo ""
echo "Project '$PROJECT_NAME' initialized successfully!"
echo ""
echo "Next steps:"
echo "  1. Edit PROJECT.md with your project details"
echo "  2. Configure .env with your API keys and database URL"
echo "  3. Update prisma/schema.prisma with your data model"
echo "  4. Run 'npm install'"
echo "  5. Run 'npx prisma migrate dev --name init'"
echo "  6. Run 'npm run dev'"
