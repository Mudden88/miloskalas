# Milos Kalas (Escape Room)

A browser-based escape room puzzle with a stylish retro interface. Enter the correct password to unlock the next clue!

## Features

- 🔐 Password-protected access system
- 🎵 Audio feedback on successful entry
- ✨ Smooth border animation on success screen
- 🎨 Customizable background and sound effects

## Run locally

Open `src/index.html` in a browser.

## How it works

1. Enter the password in the input field
2. Click **ENTER** to submit
3. Correct answer displays an `ACCESS_GRANTED` screen with the next clue and plays a success sound
4. Incorrect answer shows `ACCESS_DENIED` and allows you to retry

![Preview](/src/public/preview.png)

## Customize

### Password

Change the correct password in `src/app.js`:

```javascript
const password = ["zero", "one", "two", "three"];
// Modify the check in the checkAnswer function to validate against a different password
```

### Assets

Replace files in `src/public/` to customize:

- `background.png` - Background image
- `ElevenLabs_Positive_chime_for_accepted_user_input.mp3` - Success sound
- `preview.png` - Readme preview image

## Technical Details

- **HTML**: Form-based interface with success/fail message states
- **CSS**: Retro styling with animated border effects
- **JavaScript**: Form validation and state management

## Warning

⚠️ This app is **NOT** created with the intent to be deployed to production. It's designed for local use in escape room experiences or puzzles.
