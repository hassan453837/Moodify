## Packages
react-webcam | Access user camera for emotion detection
face-api.js | Client-side emotion detection models
framer-motion | Complex animations for the mascot and transitions
react-speech-recognition | Web Speech API wrapper for voice commands
canvas | Required for face-api.js in some environments (dev dependency usually but good to have)

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  display: ["var(--font-display)"],
  body: ["var(--font-body)"],
  mono: ["var(--font-mono)"],
}

Load face-api.js models from public/models or a CDN.
Using local storage for user preferences (theme, recent moods).
