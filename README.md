# Pretend Tap

It helps people who are nervous about phones practice an app without fear of pressing the wrong thing.

You see a picture of a phone and one thing to do. Tap the right spot and you move on. Tap the wrong spot and you get a hint. It is only a picture, so nothing real can happen.

Made by Sree. Started December 28, 2026.

## Try it

Open <https://javalkarsreecharan-lgtm.github.io/pretend-tap/>. There is nothing to install.

## What it does

1. **Practice.** Hints get stronger: first which way to look, then the helper's hint, then the spot itself.
2. **Ready-made lessons.** Send a text, join a video call, make the words bigger, block a scam text.
3. **Make a lesson.** Add your own screenshots, mark the tap spots, cover private info, and share it as a file.

## What it can't do

- It knows taps only. No typing, swiping or holding.
- Lessons are saved in one browser. To move one, use its lesson file.
- It can't tell if a screenshot shows private info. The person making the lesson has to check.
- The ready-made screens are drawings. A real phone may look different.

## Privacy

No account and no tracking. Screenshots are never uploaded. A rule in `index.html` (the Content-Security-Policy line) blocks the page from sending data to other websites.

## Files

| File | Job |
|---|---|
| `js/lessons.js` | The ready-made lessons and their drawings |
| `js/player.js` | Practice mode and hints |
| `js/maker.js` | The lesson maker |
| `js/store.js` | Saving lessons and checking lesson files |
| `js/app.js` | Picks which page to show |
| `js/dom.js` | Small helpers |
| `sw.js` | Lets the site open with no internet |
| `tests/test.js` | Uses the site like a person and checks it |

## Test it

`npm install`, then `npx playwright install chromium`, then `npm test`.

## What we used

- [Andika](https://software.sil.org/andika/) font by SIL, free under the SIL Open Font License (`fonts/ANDIKA-LICENSE.txt`)
- [Playwright](https://playwright.dev/), free (Apache 2.0), only for testing
- Claude, an AI by Anthropic, helped research and write the code. `LOG.md` says who did what.
