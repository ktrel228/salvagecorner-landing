#!/bin/bash

# Salvage Corner - Manual Deployment Script
# This script updates inventory data from MongoDB and deploys to Railway

set -e  # Exit on error

echo "🚀 Salvage Corner Deployment Script"
echo "===================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Export fresh data from MongoDB
echo -e "\n${YELLOW}Step 1: Exporting data from MongoDB...${NC}"
cd ../salvageCorner-crawler

# Run export scripts
echo "Exporting featured cars..."
python export_sample_data.py
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Featured cars exported${NC}"
else
    echo -e "${RED}✗ Failed to export featured cars${NC}"
    exit 1
fi

echo "Exporting full inventory..."
python export_all_inventory.py
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Full inventory exported${NC}"
else
    echo -e "${RED}✗ Failed to export inventory${NC}"
    exit 1
fi

# Step 2: Go back to web directory
cd ../salvagecorner-web

# Step 3: Build the Next.js app
echo -e "\n${YELLOW}Step 2: Building Next.js application...${NC}"
npm run build
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Build successful${NC}"
else
    echo -e "${RED}✗ Build failed${NC}"
    exit 1
fi

# Step 4: Deploy to Railway
echo -e "\n${YELLOW}Step 3: Deploying to Railway...${NC}"
echo "Make sure you're logged in to Railway CLI (railway login)"
echo "Press Enter to continue or Ctrl+C to cancel..."
read

railway up
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Deployment successful!${NC}"
    echo -e "\n${GREEN}🎉 Your website has been updated with the latest inventory data!${NC}"
else
    echo -e "${RED}✗ Deployment failed${NC}"
    exit 1
fi

echo -e "\n${GREEN}Deployment complete!${NC}"
echo "Your website should be live at your Railway URL shortly."