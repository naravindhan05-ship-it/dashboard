# Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v16.0.0 or higher)
- **npm** (v7.0.0 or higher) or **yarn** (v1.22.0 or higher)

### Check Your Installation

```bash
node --version
npm --version
```

## Step-by-Step Installation

### 1. Navigate to Project Directory

```bash
cd /Users/puviyan/StudioProjects/dashboard
```

### 2. Install Dependencies

Using npm:
```bash
npm install
```

Or using yarn:
```bash
yarn install
```

This will install all required dependencies:
- React 18.2.0
- React DOM 18.2.0
- React Router DOM 6.20.0
- Axios 1.6.2
- Recharts 2.10.3
- Vite 5.0.8
- Tailwind CSS 3.3.6
- And other development dependencies

### 3. Start Development Server

Using npm:
```bash
npm run dev
```

Or using yarn:
```bash
yarn dev
```

The application will start on `http://localhost:3000` and automatically open in your default browser.

### 4. Login to Dashboard

Use any credentials to log in:
- **Email**: Any valid email format (e.g., `demo@example.com`)
- **Password**: Any password with 6+ characters (e.g., `password123`)

## Build for Production

### Create Production Build

Using npm:
```bash
npm run build
```

Or using yarn:
```bash
yarn build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

Using npm:
```bash
npm run preview
```

Or using yarn:
```bash
yarn preview
```

## Project Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, Vite will automatically use the next available port (3001, 3002, etc.).

### Dependencies Installation Issues

If you encounter issues during installation:

1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```

2. Delete `node_modules` and `package-lock.json`:
   ```bash
   rm -rf node_modules package-lock.json
   ```

3. Reinstall:
   ```bash
   npm install
   ```

### Build Errors

If you encounter build errors:

1. Ensure all dependencies are installed
2. Check Node.js version (must be v16+)
3. Clear Vite cache:
   ```bash
   rm -rf node_modules/.vite
   ```

## Environment Variables

Create a `.env` file in the root directory (optional):

```env
VITE_API_BASE_URL=https://jsonplaceholder.typicode.com
VITE_APP_NAME=Modern Dashboard
VITE_APP_VERSION=1.0.0
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Tips

### Hot Module Replacement (HMR)

Vite provides instant HMR. Changes to your code will reflect immediately in the browser without a full page reload.

### Dark Mode

Toggle dark mode using the moon/sun icon in the top navigation bar. Your preference is saved in localStorage.

### API Integration

The app uses JSONPlaceholder API for demo user data. No API key required.

## Next Steps

After installation:

1. ✅ Explore the Dashboard page with analytics charts
2. ✅ Check the Users page with search and pagination
3. ✅ Visit Settings to update profile and toggle theme
4. ✅ Test responsive design by resizing browser window
5. ✅ Review the code structure in `src/` folder

## Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to Netlify

### Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json scripts:
   ```json
   "deploy": "gh-pages -d dist"
   ```

3. Build and deploy:
   ```bash
   npm run build
   npm run deploy
   ```

## Support

For issues or questions:
- Check the README.md for detailed documentation
- Review PORTFOLIO.md for technical explanations
- Examine the code comments for implementation details

---

**Happy Coding! 🚀**
