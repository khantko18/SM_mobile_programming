ASSETS FOLDER - Image Files
=============================

This folder should contain the following image assets for the Money Tracker app:

1. logo.png
   - Recommended size: 512x512 pixels
   - Format: PNG with transparency
   - Description: App logo/icon
   - Usage: App branding and splash screen
   - Note: Currently not used in the app, but can be added to Header component

2. header-bg.png
   - Recommended size: 1080x400 pixels
   - Format: PNG or JPEG
   - Description: Background image for headers
   - Usage: Header background (currently using gradient instead)
   - Note: Can replace LinearGradient in Header.js with ImageBackground

FOR EXPO SNACK:
===============
Since Expo Snack doesn't require these files (we're using gradients and icons instead),
you can safely ignore these placeholders. The app will work perfectly without them.

If you want to add images in Expo Snack:
1. Click on "+" button in the file explorer
2. Select "Upload files"
3. Upload your logo.png or header-bg.png
4. Update the import statements in relevant components

ALTERNATIVE:
============
You can also use expo-asset to load images from URLs if you have them hosted online.

