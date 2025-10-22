# 🚀 Quick Deployment Guide

## Prerequisites

- Node.js 18+ installed
- Supabase account with project created
- Google AI Studio API key (for embeddings)
- Git repository

## 1. Environment Setup

Create `.env.local` file in the root directory:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here

# AI API Keys
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_HUGGINGFACE_API_KEY=your_hf_key (optional)
```

## 2. Database Setup

### Step 1: Enable pgvector Extension
In Supabase Dashboard:
1. Go to Database → Extensions
2. Search for "vector"
3. Click "Enable"

### Step 2: Run SQL Scripts
In Supabase SQL Editor:

1. Run `database-setup.sql`
   - Creates tables (notes, folders, tags, etc.)
   - Sets up relationships
   - Adds RLS policies

2. Run `database-embeddings-setup.sql`
   - Adds embedding columns
   - Creates similarity functions
   - Sets up vector indexes

## 3. Install Dependencies

```bash
cd cortex
npm install --legacy-peer-deps
```

## 4. Test Locally

```bash
npm run dev
```

Visit `http://localhost:3000` and verify:
- [ ] Homepage loads
- [ ] Can sign up/login
- [ ] Dashboard displays
- [ ] Can create notes
- [ ] Search works

## 5. Build for Production

```bash
npm run build
```

If build succeeds, you're ready to deploy!

## 6. Deploy

### Option A: Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for production"
   git push
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Framework: Next.js (auto-detected)

3. **Add Environment Variables**
   In Vercel project settings:
   - Add all variables from `.env.local`
   - Make sure to use production values

4. **Deploy**
   - Click "Deploy"
   - Wait ~2 minutes
   - Your app is live!

### Option B: Netlify

1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   
2. **Environment Variables**
   - Add all from `.env.local`

3. **Deploy**

### Option C: Self-Hosted

```bash
# Build
npm run build

# Start
npm start

# Or use PM2
npm install -g pm2
pm2 start npm --name "cortex" -- start
```

## 7. Post-Deployment Verification

### Critical Checks
- [ ] Can access homepage
- [ ] Can sign up with new account
- [ ] Can log in
- [ ] Dashboard loads with no errors
- [ ] Can create a note
- [ ] Can edit a note
- [ ] Search works
- [ ] Settings panel works
- [ ] Command palette works (⌘K)

### Feature Checks
- [ ] Create folder
- [ ] Create tag
- [ ] Delete tag (with confirmation)
- [ ] Toggle favorite
- [ ] Open Knowledge Graph
- [ ] Use Context Chat
- [ ] View notifications
- [ ] Change theme in settings

### API Checks
- [ ] Embeddings generate (check console)
- [ ] AI chat responds
- [ ] Knowledge graph loads
- [ ] Search returns results

## 8. Monitoring Setup (Optional but Recommended)

### Add Sentry for Error Tracking

```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

### Add Vercel Analytics (Free with Vercel)

In `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## 9. Common Issues & Solutions

### Build Fails
```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

### Database Connection Issues
- Verify Supabase URL and keys
- Check if RLS policies are enabled
- Ensure database is accessible

### Embeddings Not Working
- Verify Gemini API key is valid
- Check API quota (1500/day free)
- Look at console for errors

### Knowledge Graph Empty
- Ensure notes have embeddings
- Wait a few minutes after creating notes
- Check API responses in Network tab

## 10. Maintenance

### Regular Tasks
- **Daily**: Monitor error logs
- **Weekly**: Check API usage/quotas
- **Monthly**: Update dependencies
- **Quarterly**: Review security

### Update Dependencies
```bash
npm update
npm audit fix
```

### Backup Database
In Supabase Dashboard:
- Database → Backups
- Schedule automatic backups
- Download manual backup before major changes

## 🎉 You're Live!

Congratulations! Your Cortex instance is now running in production.

### Next Steps
1. Share with users
2. Collect feedback
3. Monitor usage
4. Plan improvements

### Support
- Check documentation in `/docs`
- GitHub Issues for bugs
- Community Discord (if available)

---

**Need Help?**
- Review `PRODUCTION_READINESS_REPORT.md`
- Check `TROUBLESHOOTING.md` (if exists)
- Review individual feature guides

**Happy Deploying! 🚀**
