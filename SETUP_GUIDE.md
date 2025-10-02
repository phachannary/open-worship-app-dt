# Open Worship App - Complete Setup Guide

## 🎯 Project Overview
Open Worship App is a fully open-source, free worship service presentation application built with React, Electron, and TypeScript.

## 📋 Prerequisites

### Required Software:
1. **Node.js** (v18.16.0 or higher) - ✅ Installed: v22.16.0
2. **.NET 8.0 SDK** - ✅ Installed: v8.0.413
3. **Git** (for Git Bash) - ✅ Installed: v2.49.0
4. **Windows Developer Mode** (for Electron builds)

### System Requirements:
- Windows 10/11 (64-bit)
- 4GB RAM minimum
- 2GB free disk space

## 🚀 Quick Start

### 1. Clone/Setup Project
```bash
# Navigate to project directory
cd D:\Nary\ROLCC\open-worship-app-dt
```

### 2. Install Dependencies
```bash
# Install npm packages
npm install --ignore-scripts

# Run build script (requires Git Bash)
& "C:\Program Files\Git\bin\bash.exe" "extra-work/bin-helper/build.sh"
```

### 3. Run Development Server
```bash
# Web version (recommended for development)
npm run vite:dev

# Full Electron app
npm run dev
```

### 4. Access Application
- **Web Version**: https://localhost:3000/ (or 3001 if 3000 is busy)
- **Electron App**: Will open automatically

## 📁 Project Structure

```
open-worship-app-dt/
├── src/                    # Main source code
│   ├── components/         # React components
│   ├── pages/             # Page components
│   ├── helper/            # Utility functions
│   └── ...
├── electron/              # Electron main process
├── extra-work/            # Build scripts and helpers
│   ├── bin-helper/        # .NET build scripts
│   └── ...
├── public/                # Static assets
└── package.json           # Project configuration
```

## 🛠️ Available Scripts

### Development
```bash
npm run vite:dev          # Start Vite dev server
npm run dev               # Start full Electron app
npm run electron:dev      # Electron development mode
```

### Building
```bash
npm run build             # Build for production
npm run electron:build    # Build Electron only
```

### Packaging
```bash
npm run pack:win          # Package for Windows
npm run pack:mac          # Package for macOS
npm run pack:linux        # Package for Linux
```

### Linting & Formatting
```bash
npm run lint              # Run all linting
npm run lint:pre          # Prettier formatting
npm run lint:es           # ESLint checking
```

## 🔧 Troubleshooting

### Common Issues:

1. **"dotnet not found"**
   - Install .NET 8.0 SDK: `winget install Microsoft.DotNet.SDK.8`
   - Refresh environment: `refreshenv`

2. **"bash not found"**
   - Install Git with Git Bash
   - Use: `& "C:\Program Files\Git\bin\bash.exe" "script.sh"`

3. **Build script fails**
   - Check network connectivity
   - Try running without external downloads
   - Use web version for development

4. **Port conflicts**
   - Vite will automatically use next available port
   - Check terminal output for correct URL

### Environment Variables
Create `.env` file in project root (optional):
```env
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=
AWS_BUCKET_NAME=
AWS_DISTRIBUTION_ID=
```

## 📚 Development Guidelines

### Code Structure:
- **TypeScript**: All new code should be in TypeScript
- **React Hooks**: Use functional components with hooks
- **SCSS**: Styling with SCSS modules
- **Electron**: Main process in `electron/` directory

### File Naming:
- Components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- Styles: `ComponentName.scss`

### Git Workflow:
```bash
git add .
git commit -m "descriptive message"
git push origin main
```

## 🎨 Features Overview

### Core Features:
- **Bible Reader**: Scripture display and search
- **Song Lyrics**: Worship song management
- **Presentation**: Slide creation and display
- **Background**: Customizable backgrounds
- **Playlist**: Service planning tools

### Technical Features:
- **Real-time Updates**: Live presentation sync
- **Multi-format Support**: PDF, PowerPoint, Images
- **Responsive Design**: Works on various screen sizes
- **Offline Capability**: Works without internet

## 🔒 Security Notes

- All dependencies are open-source
- No external API keys required for basic functionality
- Local file processing only
- HTTPS development server

## 📞 Support

- **Issues**: GitHub Issues
- **Email**: eng.raksa@gmail.com
- **Documentation**: README.md in project root

## 📄 License

GNU GENERAL PUBLIC LICENSE Version 2

---

**Last Updated**: August 8, 2025
**Version**: 2025.07.31 