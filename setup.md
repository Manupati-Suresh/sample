# Setup Instructions

## 1. Environment Variables
Copy `.env.example` to `.env.local` and fill in your credentials:

### Auth0 Setup
1. Go to https://auth0.com and create a free account
2. Create a new application (Single Page Application)
3. Set Allowed Callback URLs: `http://localhost:3000/api/auth/callback`
4. Set Allowed Logout URLs: `http://localhost:3000`
5. Copy the Domain, Client ID, and Client Secret to your `.env.local`

### Google Gemini API
1. Go to https://ai.google.dev/
2. Get a free API key
3. Add it to your `.env.local` as `GOOGLE_API_KEY`

### Supabase (Optional)
1. Go to https://supabase.com and create a free project
2. Copy the URL and anon key to your `.env.local`

## 2. Install Dependencies
```bash
npm install
```

## 3. Run Development Server
```bash
npm run dev
```

## 4. Run Tests
```bash
npm test
```

## 5. Deploy to Vercel
1. Push to GitHub
2. Connect your GitHub repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!