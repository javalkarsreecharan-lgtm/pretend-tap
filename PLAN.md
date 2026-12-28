# The plan on one page

**In one sentence:** It helps people nervous about phones learn an app without fear of pressing the wrong thing.

**The 3 features**
1. Practice on pictures, with hints
2. Ready-made lessons anyone can try right away
3. Make your own lesson from screenshots

**Not now:** accounts, links that share a lesson, typing or swiping in homemade lessons, other languages, AI that finds the tap spot, print, a phone app.

**Tools:** plain HTML, CSS and JavaScript. No framework, because the site is small and this way anyone can read every line. GitHub Pages will host it for free.

**How the parts connect**

```
screenshots --> lesson maker --> saved in this browser --> practice
                                     |        ^
                                     v        |
                                  lesson file (to share)

ready-made lessons ------------------------------------> practice
```

**How a tap is checked:** each tap spot is saved as parts of the picture (such as "30% across, 20% down"), so it works at any screen size. A tap counts if it lands in the box or within 22 pixels of it, which helps shaky fingers.
