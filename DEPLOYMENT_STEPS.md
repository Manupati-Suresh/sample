# 🚀 Deployment Steps

## **Step 1: Prepare for Git**
```bash
# Navigate to your project directory
cd C:\Users\manup\Downloads\sample\sample

# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - ChatGPT Clone"
```

## **Step 2: Create GitHub Repository**
1. Go to https://github.com
2. Click "New Repository"
3. Name it **"sample"** (exactly as required)
4. Don't initialize with README (we already have one)
5. Click "Create Repository"

## **Step 3: Push to GitHub**
```bash
# Add remote origin (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/sample.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## **Step 4: Deploy to Vercel**
1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Import your "sample" repository
5. Configure environment variables:

### **Environment Variables for Vercel:**
```
AUTH0_SECRET=a1b2c3d4e5f6789012345678901234567890abcdef1234567890abcdef123456
AUTH0_BASE_URL=https://your-app-name.vercel.app
AUTH0_ISSUER_BASE_URL=https://your-auth0-domain.auth0.com
AUTH0_CLIENT_ID=your-actual-client-id
AUTH0_CLIENT_SECRET=your-actual-client-secret
GOOGLE_API_KEY=your-actual-google-api-key
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

6. Click "Deploy"

## **Step 5: Update Auth0 Settings**
After deployment, update your Auth0 application settings:

**Allowed Callback URLs:**
```
http://localhost:3000/api/auth/callback,https://your-app-name.vercel.app/api/auth/callback
```

**Allowed Logout URLs:**
```
http://localhost:3000,https://your-app-name.vercel.app
```

**Allowed Web Origins:**
```
http://localhost:3000,https://your-app-name.vercel.app
```

## **Step 6: Update README.md**
Replace the content in README.md with just your live URL:
```
https://your-app-name.vercel.app
```

## **Step 7: Create Demo Video**
1. Go to https://loom.com
2. Record your screen
3. Show the running application
4. Explain the code structure
5. Demonstrate features

## **✅ Submission Checklist**
- [ ] GitHub repository named "sample"
- [ ] Live application on Vercel
- [ ] README.md contains only the live URL
- [ ] Demo video created
- [ ] All features working

## **🎯 Your app includes:**
- ✅ Next.js with App Router
- ✅ tRPC for APIs
- ✅ Bootstrap UI (mobile-first)
- ✅ Google Gemini AI integration
- ✅ Image generation capability
- ✅ Auth0 authentication ready
- ✅ Supabase database ready
- ✅ Jest testing framework
- ✅ TypeScript throughout
- ✅ Mobile-responsive design