# Pretend Tap

It helps people who are nervous about phones practice an app without fear of pressing the wrong thing.

You see a picture of a phone and one thing to do. Tap the right spot and you move on. Tap the wrong spot and you get a hint. It is only a picture, so nothing real can happen.

Made by Sree. Started December 28, 2026.

## Try it

Open <https://javalkarsreecharan-lgtm.github.io/pretend-tap/>. There is nothing to install.

## What it does

1. **Practice.** Hints get stronger: first which way to look, then the helper's hint, then the spot itself.
2. **Ready-made lessons for Apple and Android.** Send a text, make a video call, make words bigger, block a scam text.
3. **Make a lesson.** Add your own screenshots, mark the tap spots, cover private info, and share it as a file.

## What it can't do

- It knows taps only. No typing, swiping or holding.
- Lessons are saved in one browser. To move one, use its lesson file.
- It can't tell if a screenshot shows private info. The person making the lesson has to check.
- The ready-made screens are drawings. The Apple ones follow iOS 27 and the Android ones follow a Google Pixel. Older phones and other brands, such as Samsung, look different.

## Privacy

No account and no tracking. Screenshots are never uploaded. A rule in `index.html` (the Content-Security-Policy line) blocks the page from sending data to other websites.

## Files

| File | Job |
|---|---|
| `js/draw.js` | Draws the pretend Apple and Android screens |
| `js/lessons.js` | The steps, words and hints of the ready-made lessons |
| `js/player.js` | Practice mode and hints |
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

Looked up on December 28, 2026. They were read, not tried on real phones yet.

- iPhone text size: [Mac Observer on iOS 27](https://www.macobserver.com/tips/round-ups/ios-27-text-size-bold-text-liquid-glass-appearance-settings/) and [Apple, for older versions](https://support.apple.com/102453)
- iPhone blocking: [Apple](https://support.apple.com/en-gb/HT202747) and [AT&T](https://www.att.com/device-support/article/142077/apple/iphone-17-pro)
- iPhone video call: [Solve Your Tech on iOS 27](https://www.solveyourtech.com/how-do-i-use-facetime-on-my-iphone-5/)
- Android blocking: [Google Messages Help](https://support.google.com/messages/answer/9061432?hl=en)
- Android video call: [Android Help](https://support.google.com/android/answer/14103893?hl=en)
- Android text size: [AT&T, Pixel 10 Pro](https://www.att.com/device-support/article/140250/google/pixel-10-pro/)

iPhone and FaceTime are Apple trademarks. Android and Google Pixel are Google trademarks. This project is not connected to either company.

## What we used

- [Andika](https://software.sil.org/andika/) font by SIL, free under the SIL Open Font License (`fonts/ANDIKA-LICENSE.txt`)
- [Playwright](https://playwright.dev/), free (Apache 2.0), only for testing
- Claude, an AI by Anthropic, helped research and write the code. `LOG.md` says who did what.
