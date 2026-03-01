#!/bin/bash

# Deployment script for Salvage Corner website
# Can be deployed to either Tailscale server

echo "Building Salvage Corner website..."

# Build the production version
npm run build

# Create deployment package
echo "Creating deployment package..."
tar -czf salvagecorner-web.tar.gz .next package.json package-lock.json public

echo "Build complete!"
echo ""
echo "Deployment options:"
echo "1. Deploy to ktrelserver (100.115.31.87)"
echo "2. Deploy to ktrellinux (100.85.162.43)"
echo "3. Deploy to Railway (railway up)"
echo ""
echo "For manual deployment:"
echo "  scp salvagecorner-web.tar.gz user@<server>:/var/www/"
echo "  ssh user@<server>"
echo "  cd /var/www && tar -xzf salvagecorner-web.tar.gz"
echo "  npm install --production"
echo "  npm start"