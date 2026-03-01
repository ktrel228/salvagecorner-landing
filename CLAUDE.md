# CLAUDE.md - Salvage Corner Website

## Project Overview
Professional website for Salvage Corner license application displaying salvage car auction inventory with real data from MongoDB.

## Business Information (REQUIRED)
```
Salvage Corner
500 W 5th St, Ste 800 PMB1114
Winston-Salem, NC 27101
United States

Email: kwame@salvagecorner.com
Phone: 336-392-7746
```

## Tech Stack
- Next.js 15.5.3 with TypeScript
- React 19 with Tailwind CSS
- FormSubmit.co for contact forms (no API keys needed)
- Static JSON files for inventory (secure approach)

## Project Structure
```
salvagecorner-web/
├── app/
│   ├── page.tsx           # Homepage with all sections
│   ├── inventory/
│   │   └── page.tsx       # Full inventory page (200 cars)
│   ├── mockData.ts        # Auto-generated featured cars (12)
│   └── inventoryStats.ts  # Auto-generated statistics
├── public/
│   └── inventory.json     # Full inventory data (200 cars)
├── deploy-to-railway.bat  # Windows deployment script
├── deploy-to-railway.sh   # Linux/WSL deployment script
└── CLAUDE.md             # This file
```

## Key Features Implemented

### 1. Contact Form (FormSubmit.co)
- No API keys or backend needed
- Sends emails directly to kwame@salvagecorner.com
- Pre-fills car details when "Get Details" is clicked
- Located in app/page.tsx lines 165-222

### 2. Real MongoDB Data Integration
- Featured cars (12) in mockData.ts
- Full inventory (200) in public/inventory.json
- Shows real IAAI auction locations (Amarillo, Las Vegas, Portland, etc.)
- Export scripts in ../salvageCorner-crawler/

### 3. Security Implementation
- MongoDB URI only used server-side during build
- Frontend only accesses static JSON files
- No database credentials exposed
- FormSubmit.co handles emails without API keys

## Deployment Workflow

### Local Development
```bash
npm install
npm run dev  # Runs on port 3001 if 3000 is busy
```

### Manual Deployment Process
After running the crawler to get new data:

```bash
# Windows: Double-click or run:
deploy-to-railway.bat

# WSL/Linux:
./deploy-to-railway.sh
```

This script automatically:
1. Exports fresh data from MongoDB
2. Builds Next.js with new data
3. Deploys to Railway

### Manual Steps (if needed)
```bash
# 1. Export data
cd ../salvageCorner-crawler
python export_sample_data.py    # 12 featured cars
python export_all_inventory.py  # 200 total cars

# 2. Build website
cd ../salvagecorner-web
npm run build

# 3. Deploy
railway up
```

### Staging Server
- URL: http://100.115.31.87:3001
- Server: ktrelserver (Tailscale)
- Deploy: `npm run build && npm start`

## Data Export Scripts

### export_sample_data.py
- Exports 12 featured cars to mockData.ts
- Uses `branch_location` field from MongoDB
- Generates realistic auction dates

### export_all_inventory.py
- Exports all 200 cars to public/inventory.json
- Creates inventoryStats.ts with statistics
- Updates make/model counts and price ranges

### Field Mapping (MongoDB → Website)
```python
"location": car.get('branch_location', 'Various Locations'),  # Fixed field
"price": car.get("buy_now_price") or car.get("est_retail_value"),
"mileage": car.get("odometer_orr") or car.get("odometer"),
"damage": car.get("primary_damage", "Unknown"),
"image": car.get("images", [default_image])[0]
```

## Common Issues & Solutions

### Homepage Shows Old Data (But Inventory Page is Updated)
**Problem**: Featured cars on homepage not updating
**Solution**: Clear browser cache and rebuild
```bash
# Clear Next.js cache and rebuild
rm -rf .next
npm run build
npm start

# In browser: Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
```

### Wrong Location Data
**Problem**: All cars showing "Charlotte, NC"
**Solution**: Use `branch_location` field, not `location` or `auction_location`

### Port 3001 Instead of 3000
**Normal**: Next.js auto-selects 3001 if 3000 is busy

### MongoDB URI Security
**Never**: Put URI in frontend code
**Always**: Use export scripts that run locally

### Data Not Updating After Export
**Check these files were updated**:
- `app/mockData.ts` - Should have 12 cars with real locations
- `public/inventory.json` - Should have 200 cars
- Both files should have matching timestamps

**If files are updated but site shows old data**:
1. Clear Next.js cache: `rm -rf .next`
2. Rebuild: `npm run build`
3. Clear browser cache
4. Restart dev server

## Railway CLI Setup & Deployment

### How Railway CLI Works
Railway CLI deploys directly from your local machine - **no GitHub required**!

```
Your Local Machine → Railway CLI → Railway Servers
                     (direct upload)
```

### First Time Setup
```bash
# 1. Install Railway CLI globally
npm install -g @railway/cli

# 2. Login to Railway (opens browser)
railway login

# 3. Initialize a new project OR link existing
railway init  # Creates new Railway project
# OR
railway link  # Links to existing Railway project

# 4. Verify setup
railway status  # Shows current project info
```

### How Deployment Works
When you run `railway up`, the CLI:
1. Packages all your local files (including updated JSON)
2. Uploads directly to Railway servers
3. Railway detects it's a Next.js app
4. Runs `npm install` and `npm run build` on their servers
5. Deploys the built application

### Why This Works Well
- **No Git commits needed** for inventory updates
- **MongoDB URI stays local** - never in version control
- **Direct deployment** - no GitHub middleman
- **Faster updates** - one command does everything

### Alternative: GitHub Integration (Optional)
If you prefer using GitHub:
```bash
# Push to GitHub
git add .
git commit -m "Update inventory"
git push

# Railway auto-deploys if connected to GitHub repo
```

But the local CLI method is simpler for data updates!

## Important Decisions Made

1. **Static Files vs API**: Chose static JSON for maximum security
2. **FormSubmit.co vs Custom API**: No backend needed, simpler
3. **Manual vs Auto Deploy**: Manual gives you control after crawler runs
4. **Real Data Export**: Fixed to use correct MongoDB fields

## Contact Form Details
- Emails go to: kwame@salvagecorner.com
- Service: FormSubmit.co (free, no setup)
- Pre-fills: Car details when "Get Details" clicked
- Fields: Name, Email, Phone, Message

## International Shipping Feature
Added as requested - shown with ship icon in features section

## Future Considerations

### If Moving to Production
1. Set up GitHub Actions for automated deploys (optional)
2. Add analytics tracking
3. Implement SEO optimizations
4. Consider CDN for images

### If Adding Backend
1. Create API endpoints for inventory
2. Add authentication if needed
3. Implement real-time updates
4. Add admin panel for data management

## Quick Commands
```bash
# Update inventory and deploy
cd salvagecorner-web && deploy-to-railway.bat

# Just deploy code changes (no data update)
npm run build && railway up

# Check deployment
railway logs
railway open  # Opens dashboard
```

## Remember
- Run crawler first, then deploy script
- MongoDB URI stays local only
- Static files = maximum security
- Manual control over when updates happen