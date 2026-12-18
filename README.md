# CatMar — My Virtual Cat

A starter virtual-pet project with a playful kitten UI, feeding, water, play, petting, sleep, home commands, simple needs meters, and local saving.

## Run locally
Open `index.html` in a browser. For best PWA behavior, serve the folder with a local web server.

## Publish on GitHub Pages
1. Create a GitHub repository named `catmar`.
2. Upload the contents of this ZIP to the repository root (including `.github`).
3. In repository Settings → Pages, choose **GitHub Actions** as the source.
4. The workflow publishes the web/PWA starter.

## Android APK
This starter is a web/PWA prototype, not yet a native floating overlay pet. A true cat floating over other apps requires native Android overlay permission/service and more advanced animated cat assets. GitHub Pages alone cannot provide that Android system-level feature.

To wrap this prototype into Android later, use Capacitor and Android Studio, then implement the native overlay service separately.
