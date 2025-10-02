# Development Checklist - Open Worship App

## ✅ Pre-Development Setup

### Environment Verification
- [x] Node.js v22.16.0 installed
- [x] .NET 8.0 SDK installed
- [x] Git with Git Bash available
- [x] npm packages installed
- [x] Build scripts executed

### Project Access
- [x] Web server running on https://localhost:3000/
- [x] Can access application in browser
- [x] No console errors in browser
- [x] HTTPS certificate working

## 🧪 Feature Testing Checklist

### Core Application Features
- [ ] **Bible Reader**
  - [ ] Scripture search functionality
  - [ ] Verse display
  - [ ] Multiple translations
  - [ ] Book/chapter navigation

- [ ] **Song Lyrics**
  - [ ] Add new songs
  - [ ] Edit existing songs
  - [ ] Search songs
  - [ ] Display lyrics
  - [ ] Import/export functionality

- [ ] **Presentation Mode**
  - [ ] Slide creation
  - [ ] Background selection
  - [ ] Text formatting
  - [ ] Image support
  - [ ] Full-screen mode

- [ ] **Playlist Management**
  - [ ] Create service playlists
  - [ ] Reorder items
  - [ ] Save/load playlists
  - [ ] Export to different formats

### Technical Features
- [ ] **File Operations**
  - [ ] PDF upload and display
  - [ ] PowerPoint import
  - [ ] Image upload
  - [ ] File format validation

- [ ] **Real-time Features**
  - [ ] Live presentation sync
  - [ ] Multi-window support
  - [ ] Background audio
  - [ ] Timer functionality

- [ ] **UI/UX**
  - [ ] Responsive design
  - [ ] Dark/light theme
  - [ ] Keyboard shortcuts
  - [ ] Accessibility features

## 🔧 Development Workflow

### Daily Development
- [ ] Start development server: `npm run vite:dev`
- [ ] Check for TypeScript errors
- [ ] Run linting: `npm run lint`
- [ ] Test changes in browser
- [ ] Commit changes with descriptive messages

### Before Committing
- [ ] Run `npm run lint:all:error`
- [ ] Fix any TypeScript errors
- [ ] Test affected features
- [ ] Update documentation if needed
- [ ] Check for console errors

### Before Release
- [ ] Run full build: `npm run build`
- [ ] Test Electron app: `npm run dev`
- [ ] Package for target platform
- [ ] Update version in package.json
- [ ] Create release notes

## 🐛 Common Issues & Solutions

### Build Issues
- **Problem**: Build script fails
- **Solution**: Run `& "C:\Program Files\Git\bin\bash.exe" "extra-work/bin-helper/build.sh"`

- **Problem**: .NET not found
- **Solution**: Install .NET 8.0 SDK and refresh environment

- **Problem**: Port conflicts
- **Solution**: Check terminal output for correct port number

### Runtime Issues
- **Problem**: Electron app crashes
- **Solution**: Check console logs, try web version first

- **Problem**: File upload fails
- **Solution**: Check file permissions and format support

- **Problem**: Performance issues
- **Solution**: Check memory usage, optimize large files

## 📊 Performance Benchmarks

### Expected Performance
- **Startup Time**: < 5 seconds
- **File Load**: < 3 seconds for 10MB files
- **Memory Usage**: < 500MB for typical usage
- **CPU Usage**: < 30% during normal operation

### Monitoring Commands
```bash
# Check memory usage
tasklist /FI "IMAGENAME eq electron.exe"

# Check port usage
netstat -an | findstr :3000

# Check build status
npm run lint:all:error
```

## 🔄 Update Procedures

### Dependencies Update
1. Check for updates: `npm outdated`
2. Update packages: `npm update`
3. Test application functionality
4. Update documentation if needed

### .NET Updates
1. Check .NET version: `dotnet --version`
2. Update if needed: `winget upgrade Microsoft.DotNet.SDK.8`
3. Rebuild project: `npm run electron:build`

### Electron Updates
1. Update Electron: `npm update electron`
2. Test application thoroughly
3. Check for breaking changes

## 📝 Documentation Updates

### When to Update
- [ ] New features added
- [ ] API changes
- [ ] Configuration changes
- [ ] Bug fixes with workarounds
- [ ] Performance improvements

### Files to Update
- [ ] README.md
- [ ] SETUP_GUIDE.md
- [ ] Package.json (version)
- [ ] CHANGELOG.md (if exists)

## 🚀 Deployment Checklist

### Web Version
- [ ] Build production: `npm run vite:build`
- [ ] Test build locally
- [ ] Deploy to hosting service
- [ ] Update DNS if needed

### Desktop Version
- [ ] Build for target platform
- [ ] Test installer
- [ ] Create release package
- [ ] Upload to distribution platform

---

**Last Updated**: August 8, 2025
**Next Review**: September 8, 2025 