# Deployment Instructions for ekaayu.in

## Step 1: Push to GitHub

After creating a repository on GitHub, run these commands:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

## Step 2: Deploy to Vercel (Recommended)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will automatically detect it's a Vite project
5. Click "Deploy"
6. After deployment, go to Project Settings → Domains
7. Add your custom domain: `ekaayu.in`
8. Add the DNS records that Vercel provides to your domain registrar
9. Wait for DNS propagation (can take a few hours)

## Step 3: Configure DNS

At your domain registrar (where you bought ekaayu.in), add these DNS records:

### For Vercel:
- Type: A
- Name: @
- Value: 76.76.21.21

- Type: CNAME
- Name: www
- Value: cname.vercel-dns.com

### For Netlify (Alternative):
- Type: A
- Name: @
- Value: 75.2.60.5

- Type: CNAME
- Name: www
- Value: ekaayu-in.netlify.app

## Alternative: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) and sign in with GitHub
2. Click "Add new site" → "Import an existing project"
3. Select your GitHub repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"
6. Go to Site settings → Domain management
7. Add custom domain: `ekaayu.in`
8. Follow the DNS configuration instructions

## Important Notes
i  
- The `vercel.json` and `netlify.toml` files are already configured for your project
- After deployment, your site will be available at both the default URL and ekaayu.in
- SSL certificates are automatically provisioned by both platforms
- Any push to the main branch will automatically trigger a new deployment

