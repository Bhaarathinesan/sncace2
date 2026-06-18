# Premium Authentication UI - React/Next.js

A pixel-perfect, production-ready authentication screen built with React, Next.js 14, TypeScript, Tailwind CSS, and Lucide React icons.

## ✨ Features

### Design System
- **Typography**: Google Font 'Plus Jakarta Sans' (weights 200-800)
- **Brand Color**: Vibrant Emerald Green (#10b981)
- **Theme Toggle**: Dynamic light/dark mode switcher
- **Responsive Layout**: Mobile-first, 46/54 split on desktop

### Left Showcase Column
- Deep emerald/teal gradient background
- Subtle coordinate grid overlay
- Animated wireframe brand elements with pulsing green square
- Hero headline with premium typography
- Glassmorphic financial chart component featuring:
  - 5 emerald candlestick bars with dashed wicks
  - Smooth cyan trendline with glow effect
  - Animated indicator dot at peak
  - Background glow effects
- Legal footer with privacy/terms links

### Right Authentication Column
- Dynamic theme-aware styling (dark/light)
- Elegant theme toggle with Sun/Moon icons
- Premium login card with:
  - Secure access badge with shield icon
  - Email and password fields with icons
  - Password visibility toggle
  - Custom checkbox for "Remember Me"
  - Forgot password link
  - Submit button with loading state and arrow animation
  - Sign up footer link

### Interactions
- Smooth focus rings (emerald glow)
- Hover states on all interactive elements
- Active button scale effects
- Password reveal/hide toggle
- Animated loading spinner on submit
- Arrow slides right on button hover
- Pulsing animation on indicator dot
- Theme switching with smooth transitions

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with font loading
│   ├── page.tsx            # Home page (renders LoginPage)
│   └── globals.css         # Global styles and Tailwind imports
├── LoginPage.tsx           # Main authentication component
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 🎨 Component Props

The `LoginPage` component manages the following state:
- `email`: string
- `password`: string
- `showPassword`: boolean
- `rememberMe`: boolean
- `isSubmitting`: boolean
- `theme`: 'dark' | 'light'

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Font**: Plus Jakarta Sans (Google Fonts)

## 📝 Customization

### Colors
Update the emerald green accent color in `LoginPage.tsx`:
- Replace `#10b981` with your brand color
- Replace `#0da06e` (hover state) accordingly

### Theme
The component supports both dark and light modes. Customize theme colors in the conditional classes throughout the component.

### Chart Data
Modify the SVG chart in the left showcase column to reflect your own data visualization needs.

## 🎯 Features to Try

1. **Theme Toggle**: Click the Sun/Moon buttons in the top-right
2. **Password Reveal**: Click the eye icon in the password field
3. **Remember Me**: Toggle the custom checkbox
4. **Submit Form**: Click "Sign In" to see the loading animation
5. **Responsive**: Resize your browser to see the mobile layout

## 📄 License

This is a premium UI component built for demonstration purposes.

---

Built with ❤️ using React, Next.js, TypeScript, and Tailwind CSS
