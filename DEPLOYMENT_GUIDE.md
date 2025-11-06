# 🚀 Auravixia Therapy - Deployment Guide

## Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    USER BROWSER                      │
│              (https://your-app.vercel.app)          │
└─────────────────────┬───────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────┐
│                  VERCEL (Frontend)                   │
│  • React + Vite + TypeScript                        │
│  • Static Assets (HTML, CSS, JS)                    │
│  • Global CDN                                        │
└─────────────────────┬───────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────────┐
│              SUPABASE (Backend + Database)           │
│  • PostgreSQL Database (500MB free)                 │
│  • Authentication (50K users free)                  │
│  • Storage (1GB free)                               │
│  • Edge Functions (500K calls free)                 │
│  • Real-time subscriptions                          │
└─────────────────────────────────────────────────────┘
```

## What's Deployed Where

### Vercel (Frontend)
- React application
- All UI components
- Client-side routing
- Static assets (images, audio)

### Supabase (Backend)
- PostgreSQL database with tables:
  - profiles
  - therapy_sessions
  - assessments
  - reports
  - wallet_transactions
- Authentication system
- Edge Functions:
  - skin-analysis
  - phobia-assessment
  - generate-report
- File storage for user uploads

## Environment Variables Required

```env
VITE_SUPABASE_PROJECT_ID=itdqbxvaiwspdbbooqpu
VITE_SUPABASE_URL=https://itdqbxvaiwspdbbooqpu.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your_key_here
```

## Deployment Steps

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial deployment"
git remote add origin https://github.com/YOUR_USERNAME/auravixia-therapy.git
git push -u origin main
```

### 2. Deploy to Vercel
1. Go to https://vercel.com
2. Import GitHub repository
3. Add environment variables
4. Deploy

### 3. Configure Supabase
1. Add Vercel URL to allowed domains
2. Update authentication settings
3. Deploy edge functions (if needed)

## Post-Deployment Checklist

- [ ] Frontend loads correctly
- [ ] Database connection works
- [ ] User authentication works
- [ ] Therapy sessions save to database
- [ ] Reports generate correctly
- [ ] Wallet transactions work
- [ ] All API calls succeed

## Monitoring

- **Vercel Dashboard**: Monitor deployments and performance
- **Supabase Dashboard**: Monitor database usage and API calls

## Free Tier Limits

| Service | Limit | Current Usage |
|---------|-------|---------------|
| Vercel Bandwidth | 100GB/month | Monitor in dashboard |
| Supabase Database | 500MB | Check in dashboard |
| Supabase Bandwidth | 2GB/month | Check in dashboard |
| Edge Functions | 500K calls/month | Check in dashboard |

## Troubleshooting

### Database Connection Issues
- Verify environment variables in Vercel
- Check Supabase project status
- Verify allowed domains in Supabase

### Authentication Issues
- Check redirect URLs in Supabase
- Verify JWT settings
- Check browser console for errors

### Build Failures
- Check Vercel build logs
- Verify all dependencies in package.json
- Check for TypeScript errors

## Support

- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs
