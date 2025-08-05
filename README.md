# 🍔 Restaurant Onboarding System 2.0

A comprehensive multi-restaurant team member onboarding management system built with Next.js 14, React, Tailwind CSS, and Supabase/PostgreSQL.

## ✅ Current Status - FULLY FUNCTIONAL

**All major functionality is now working:**
- ✅ Restaurant Selection Landing Page (7 locations)
- ✅ Area Manager Dashboard with working buttons
- ✅ Restaurant Dashboard with team member management
- ✅ Interactive 40+ task checklist system
- ✅ Add/Edit/Delete team members
- ✅ Modal systems functioning properly
- ✅ Fallback data system (works without database)
- ✅ Progress tracking and statistics
- ✅ Export and print functionality

## 🏪 Restaurant Locations

The system manages 7 restaurant locations:
1. **Chili's Auburn Hills (#605)** - Manager: John Olenski
2. **Chili's Shelby (#420)** - Manager: Mike Rodriguez  
3. **Chili's Fort Gratiot (#330)** - Manager: Sarah Johnson
4. **Chili's O-Mall (#240)** - Manager: Lisa Chen
5. **Chili's Warren (#180)** - Manager: Bob Wilson
6. **Chili's Gratiot (#150)** - Manager: Emma Davis
7. **Chili's Rochester (#510)** - Manager: Tom Brown

## 🚀 Quick Start

### Option 1: Run with Fallback Data (Immediate)
```bash
# Clone and start immediately
git clone <repository>
cd onboardingv2
npm install
npm run dev
```
Visit http://localhost:3000 - **Everything works immediately with sample data!**

### Option 2: Full Database Setup (Production)
1. **Set up Supabase:**
   - Create account at [supabase.com](https://supabase.com)
   - Create new project
   - Copy your project URL and anon key

2. **Configure Environment:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Supabase credentials
   ```

3. **Database Schema:**
   Run this SQL in your Supabase SQL editor:
   ```sql
   -- Restaurants table
   CREATE TABLE restaurants (
     id SERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     code VARCHAR(10) NOT NULL UNIQUE,
     location VARCHAR(255) NOT NULL,
     address VARCHAR(255),
     phone VARCHAR(20),
     email VARCHAR(255),
     timezone VARCHAR(50) DEFAULT 'America/Detroit',
     settings JSONB DEFAULT '{}',
     created_at TIMESTAMP DEFAULT NOW()
   );

   -- Team members table
   CREATE TABLE team_members (
     id SERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     email VARCHAR(255),
     phone VARCHAR(20),
     position VARCHAR(100),
     start_date DATE,
     status VARCHAR(20) DEFAULT 'NOT_STARTED',
     priority VARCHAR(10) DEFAULT 'normal',
     restaurant_id INTEGER REFERENCES restaurants(id),
     checklist_data JSONB DEFAULT '{}',
     notes TEXT,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

4. **Start Development:**
   ```bash
   npm run dev
   ```

## 🎯 User Workflows

### Restaurant Manager Workflow
1. **Select Restaurant** → Choose your location from landing page
2. **Add Team Member** → Click "Add Team Member" button
3. **Manage Onboarding** → Click "View/Edit Progress" on team member cards
4. **Track Progress** → Use interactive 40+ task checklist
5. **Generate Reports** → Export data and print reports

### Area Manager Workflow  
1. **Select Area Manager** → From landing page
2. **View All Restaurants** → See multi-location overview
3. **Add New Restaurant** → Click "Add Restaurant" button
4. **Drill Down** → Click "View Dashboard" for specific restaurant
5. **Generate Reports** → Area-wide reporting and analytics

## 📋 Interactive Checklist System

### 5-Phase Onboarding Process (41 Total Tasks)

**Step 1: Setting Up New TM (12 tasks)**
- Call candidate and extend offer
- Provide start date and overview
- Download Zoom Workplace app
- Change status in KROW
- Complete New Hire Application
- Create offer in Oracle
- Obtain Person Number
- Direct to Onboarding Journey
- Schedule VFDO
- Remind about I-9 documents
- Bring headphones and phone
- Discuss dress code

**Step 2: Prior to First Day (2 tasks)**
- Verify Onboarding Journey completion
- Assign job codes and pay rate

**Step 3: Prepare Materials (6 tasks)**
- VFD Par Guide ready
- First Day Pin ready
- Print HotSchedules Welcome Sheet
- Assemble Welcome Gift
- Assign Certified Trainer
- Gather Paycard if needed

**Step 4: First Day (17 tasks)**
- Demonstrate clock-in
- Welcome with gift
- Complete I-9 verification
- Introduce to team
- Complete file folder
- Set up Brinker Nation login
- Activate Paycard
- Oracle Fusion app walkthrough
- Fill out availability
- Introduce to trainer
- Learning Path navigation
- Provide Zoom Meeting ID
- Set up for VFDO
- Verify activities completed
- Hang "New to Crew" sign
- Complete First Day modules

**Step 5: Post First Day (4 tasks)**
- Enable in Gratshare after 72 hours
- Ensure Learning Path complete
- Schedule job-specific webinar
- Complete 30-Day Survey

## ⚙️ Technical Features

### Smart Input Fields
- Text inputs for names, IDs, notes
- Date/time pickers for scheduling
- Dropdown selectors for options
- Checkbox lists for verification
- External links (HotSchedules integration)

### Interactive Features
- ✅ Real-time task completion tracking
- 📋 Copy-to-clipboard for Person Numbers
- 🔗 Direct links to external systems
- 💾 Auto-save with unsaved changes indicator
- 📊 Progress calculation and visualization
- 🖨️ Print-friendly reports
- 📧 Email integration

### Data Management
- LocalStorage for offline capability
- Database integration with Supabase
- Fallback data system for demos
- Real-time progress updates
- Export to CSV/JSON formats

## 🎨 UI/UX Features

- **Dark/Light Mode** - Toggle in header
- **Responsive Design** - Works on all devices
- **Interactive Cards** - Hover effects and animations
- **Progress Bars** - Visual completion tracking
- **Status Indicators** - Color-coded progress states
- **Search & Filtering** - Find team members quickly
- **Modal Interfaces** - Clean popup forms

## 🔧 Technology Stack

- **Frontend:** Next.js 14, React 18, Tailwind CSS
- **Backend:** Next.js API Routes, Node.js
- **Database:** Supabase (PostgreSQL)
- **Icons:** Lucide React
- **Authentication:** NextAuth.js (optional)
- **Styling:** Tailwind CSS with dark mode

## 📱 API Endpoints

### Restaurants
- `GET /api/restaurants` - List all restaurants with stats
- `POST /api/restaurants` - Create new restaurant
- `PUT /api/restaurants?id={id}` - Update restaurant
- `DELETE /api/restaurants?id={id}` - Delete restaurant

### Team Members
- `GET /api/team-members?restaurantId={id}` - Get team members
- `POST /api/team-members` - Create new team member
- `PUT /api/team-members/{id}` - Update team member/checklist
- `DELETE /api/team-members/{id}` - Delete team member

## 🚀 Deployment

### Render.com (Recommended)
```yaml
# render.yaml included for one-click deployment
services:
  - type: web
    name: restaurant-onboarding
    env: node
    buildCommand: npm install && npm run build
    startCommand: npm start
```

### Vercel
```bash
npm install -g vercel
vercel --prod
```

### Environment Variables for Production
```
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_supabase_anon_key
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your_production_secret
```

## 🐛 Troubleshooting

**Buttons not working?**
- Check browser console for errors
- Verify API endpoints are responding
- Ensure fallback data is loading

**Database connection issues?**
- Verify Supabase credentials in .env.local
- Check Supabase project status
- Fallback data will be used automatically

**Checklist not saving?**
- Check network tab for API calls
- Verify team member ID is correct
- Progress saves to localStorage as backup

## 📄 License

MIT License - Feel free to use for your restaurant operations!

---

**Ready to go!** 🎉 The system works immediately with sample data. Add your database credentials when ready for production use. 