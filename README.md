# Surgical Study Partner

## Setup (one time)

1. Install Node.js from https://nodejs.org if you don't have it

2. Open Terminal, navigate to this folder:
   ```
   cd path/to/surgical-study
   ```

3. Install dependencies:
   ```
   npm install
   ```

4. Add your API key — open `.env` and replace the placeholder:
   ```
   ANTHROPIC_API_KEY=sk-ant-your-actual-key-here
   ```

## Run it

```
npm run dev
```

This starts two things:
- The API proxy server on port 3001
- The app on port 5173

## Open on your phone

1. Make sure your phone is on the same Wi-Fi as your computer
2. In Terminal, look for the line that says something like:
   ```
   ➜  Network: http://192.168.x.x:5173/
   ```
3. Open that IP address in Safari on your iPhone
4. Safari → Share → Add to Home Screen

Done. It will open like a native app.

## Add to Home Screen (iOS)

Safari → tap Share icon → "Add to Home Screen" → Done

The icon will appear on your home screen and open without browser chrome.
