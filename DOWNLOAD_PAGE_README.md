# Download Page Integration

This document explains how the new download page functionality works and how to integrate it with real APIs.

## Overview

The download page replicates the functionality from [openworship.app/download](https://www.openworship.app/download?mv=2025.07.31) while maintaining the existing app's styling and data structure.

## Files Created/Modified

### New Files:
- `download.html` - HTML entry point for the download page
- `src/download.tsx` - React entry point for the download page
- `src/pages/DownloadPage.tsx` - Main download page component
- `src/services/downloadService.ts` - Service for handling download data and API calls

### Modified Files:
- `src/pages/HomePage.tsx` - Updated to link to the new download page

## Features

1. **Version Checking**: Compares current app version with latest available version
2. **Platform Detection**: Automatically detects user's platform and architecture
3. **Recommended Downloads**: Shows the most appropriate download for the user's system
4. **Multiple Platforms**: Supports Windows (32bit, 64bit, ARM64) and macOS (Intel, Apple Silicon)
5. **Checksum Verification**: Provides SHA512 checksums for all downloads
6. **Copy to Clipboard**: One-click copying of checksums and commit IDs
7. **Both Installer and Portable**: Offers both installer and portable zip options

## Integration with Real APIs

### Current Implementation
The download service currently uses mock data. To integrate with real APIs:

1. **Update `downloadService.ts`**:
   ```typescript
   async getVersionInfo(): Promise<VersionInfo> {
     // Replace with actual API call
     const response = await fetch('https://api.openworship.app/version');
     return response.json();
   }
   ```

2. **Get Current Version**:
   ```typescript
   getCurrentVersion(): string {
     // Get from package.json or app metadata
     return process.env.REACT_APP_VERSION || '2025.07.31';
   }
   ```

### API Endpoint Structure
The expected API response should match the `VersionInfo` interface:

```typescript
interface VersionInfo {
  currentVersion: string;
  latestVersion: string;
  commitId: string;
  downloads: DownloadInfo[];
}
```

## Usage

### Accessing the Download Page
- Navigate to `/download.html` in the desktop app
- Click "View All Downloads" or "Download Latest Version" from the home page

### Adding to Navigation
To add the download page to the main navigation, update the router configuration in `src/router/routeHelpers.tsx`:

```typescript
export const downloadTab: TabOptionType = {
  title: 'Downloads',
  routePath: '/download.html',
};
```

## Styling

The download page uses the same styling as the rest of the app:
- Dark theme (`bg-dark text-light`)
- Bootstrap classes for responsive design
- Consistent button styling and gradients
- Card-based layout for download options

## Future Enhancements

1. **Auto-update functionality**: Automatically download and install updates
2. **Download progress tracking**: Show download progress for large files
3. **Release notes**: Display changelog for each version
4. **Beta/Alpha releases**: Support for pre-release versions
5. **Download analytics**: Track which versions are most popular

## Testing

To test the download page:

1. Start the development server
2. Navigate to `http://localhost:3000/download.html`
3. Verify that:
   - Platform detection works correctly
   - Recommended download is appropriate for your system
   - Checksums can be copied to clipboard
   - All download links work
   - Version comparison shows correct status

## Troubleshooting

### Common Issues:
1. **Platform detection not working**: Check `navigator.platform` and `navigator.userAgent`
2. **Download links broken**: Verify URLs in the download service
3. **Styling issues**: Ensure Bootstrap CSS is loaded
4. **Copy to clipboard not working**: Check browser permissions for clipboard access
