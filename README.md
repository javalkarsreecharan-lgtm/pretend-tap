# Pretend Tap

It helps people who are nervous about phones practice an app without fear of pressing the wrong thing.

You see a picture of a phone and one thing to do. Tap the right spot and you move on. Tap the wrong spot and you get a hint. It is only a picture, so nothing real can happen.

Made by Sree. Started December 28, 2026.

## Try it

Open <https://javalkarsreecharan-lgtm.github.io/pretend-tap/>. There is nothing to install.

## What it does

1. **Practice.** Hints get stronger: first which way to look, then the helper's hint, then the spot itself.
2. **Twenty-six ready-made lessons each for Apple and Android,** in four groups. You really type, slide and tap.
   - Friends and family: send a text, make a video call, answer a call, send a photo, save a phone number, hear a voicemail
   - Everyday phone jobs: turn on the flashlight, take a photo, set an alarm, set a timer, get directions, write a shopping list, save a date, get on the Wi-Fi, turn off airplane mode
   - Easier to see and hear: make words bigger, make the screen brighter, make it ring louder, talk instead of typing, read tiny words, connect headphones
   - Stay safe: block a scam text, hang up on a scam call, delete a scam email, close a fake warning, update the phone
3. **Scam or safe?** A short game about spotting fake texts.
4. **A certificate** after any six lessons, to save or print.
5. **Make a lesson.** Add your own screenshots, mark the tap spots, cover private info, and share it as a file.

## What it can't do

- Homemade lessons know taps only. The ready-made ones also have sliding and spelling one short word.
- The game teaches common warning signs. It can't check a real text for you.
- Lessons are saved in one browser. To move one, use its lesson file.
- It can't tell if a screenshot shows private info. The person making the lesson has to check.
- The ready-made screens are drawings. The Apple ones follow iOS 27 and the Android ones follow a Google Pixel. Older phones and other brands, such as Samsung, look different.

## Privacy

No account and no tracking. Screenshots are never uploaded. A rule in `index.html` (the Content-Security-Policy line) blocks the page from sending data to other websites.

## Files

| File | Job |
|---|---|
| `js/draw.js` | Draws the pretend Apple and Android screens |
| `js/draw-more.js` | Draws the screens of the newer lessons |
| `js/draw-daily.js` | Draws the phone list, voicemail, maps, notes, brightness and email screens |
| `js/draw-extra.js` | Draws the talking, magnifier, headphones, airplane mode, timer, calendar, scam call and update screens |
| `js/wow.js` | The turning phones on the first page and the dark flashlight page |
| `js/lessons.js` | The steps, words and hints of the ready-made lessons |
| `js/player.js` | Practice mode and hints |
| `js/sound.js` | Sounds, splashes, and the sound and motion switches |
| `js/game.js` | The Scam or safe? game |
| `js/prize.js` | Draws the certificate |
| `js/maker.js` | The lesson maker |
| `js/store.js` | Saving lessons and checking lesson files |
| `js/app.js` | Picks which page to show |
| `js/dom.js` | Small helpers |
| `sw.js` | Lets the site open with no internet |
| `tools/make-one-file.py` | Packs the site into one file you can double-click |
| `tests/test.js` | Uses the site like a person and checks it |

## Test it

`npm install`, then `npx playwright install chromium`, then `npm test`.

## Where the steps come from

Looked up on December 28 and 31, 2026. They were read, not tried on real phones yet.

- iPhone text size: [Mac Observer on iOS 27](https://www.macobserver.com/tips/round-ups/ios-27-text-size-bold-text-liquid-glass-appearance-settings/) and [Apple, for older versions](https://support.apple.com/102453)
- iPhone blocking: [Apple](https://support.apple.com/en-gb/HT202747) and [AT&T](https://www.att.com/device-support/article/142077/apple/iphone-17-pro)
- iPhone video call: [Solve Your Tech on iOS 27](https://www.solveyourtech.com/how-do-i-use-facetime-on-my-iphone-5/)
- Android blocking: [Google Messages Help](https://support.google.com/messages/answer/9061432?hl=en)
- Android video call: [Android Help](https://support.google.com/android/answer/14103893?hl=en)
- Android text size: [AT&T, Pixel 10 Pro](https://www.att.com/device-support/article/140250/google/pixel-10-pro/)
- Android answering a call: [Google Phone Help](https://support.google.com/phoneapp/answer/2811745?hl=en)
- iPhone camera, call, video call, Messages and Settings screens: Apple Support and news screenshots of iOS 26 and 27, looked at on December 28, 2026
- Android call, camera, Messages and Settings screens: 9to5Google, Android Police and Android Authority screenshots, looked at the same day
- Fake virus warnings: [FTC on tech support scams](https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams). It says real security warnings never ask you to call a phone number.
- Closing a fake warning on iPhone: [iPhone Life](https://www.iphonelife.com/node/273995)
- Android alarm: [Google Clock Help](https://support.google.com/clock/answer/2840926?hl=en)
- Flashlight, alarm, ring sound, Wi-Fi, photo and browser screens: Google Images results from Apple Support, 9to5Google, Android Police, Android Authority and others, looked at on December 28, 2026
- Contacts, voicemail, maps, notes and email screens: Google Images results for iOS 26 and Google's Phone, Maps, Keep and Gmail apps, looked at on December 28, 2026
- Android timer: [9to5Google](https://9to5google.com/2026/09/03/google-clock-timers-redesign/). The 10 min button starts right away.
- Android magnifier: [Pixel Phone Help](https://support.google.com/pixelphone/answer/14140405?hl=en). It is a free app from the Play Store.
- Android call blocking: [Google Phone Help](https://support.google.com/phoneapp/answer/6325463?hl=en-GB)
- Callers who ask for a code: [FTC on verification codes](https://consumer.ftc.gov/consumer-alerts/2024/03/whats-verification-code-why-would-someone-ask-me-it). It says to hang up and block the number.
- Talking to type, magnifier, headphones, timer, calendar, call blocking and update screens: Google Images results from Apple Support, Google Help, 9to5Google, Android Authority and others, looked at on December 31, 2026
- Scam signs: [FTC on scam texts](https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages) and [FTC on surprise texts](https://consumer.ftc.gov/consumer-alerts/2025/04/unexpected-text-scam)

The screens are redrawn by us and made simpler. They have not been compared with phones in our hands yet.

iPhone and FaceTime are Apple trademarks. Android and Google Pixel are Google trademarks. This project is not connected to either company.

## What we used

- [Andika](https://software.sil.org/andika/) font by SIL, free under the SIL Open Font License (`fonts/ANDIKA-LICENSE.txt`)
- [Playwright](https://playwright.dev/), free (Apache 2.0), only for testing
- Claude, an AI by Anthropic, helped research and write the code. `LOG.md` says who did what.
