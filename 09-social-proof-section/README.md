# Frontend Mentor - Social proof section solution

This is a solution to the [Social proof section challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/social-proof-section-6e0qTv_bA). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

The section shows a headline, three star-rating cards, and three customer testimonials. It is built mobile-first: the cards stack in one column on mobile and tablet, and on desktop the rating cards and testimonials are staggered like steps.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the section depending on their device's screen size

### Screenshot

![Screenshot of my solution at 1440px](./screenshot.jpg)
![Screenshot of my solution at 768px](./screenshot-tablet.jpg)
![Screenshot of my solution at 375px](./screenshot-mobile.jpg)

### Links

- Solution URL: [GitHub repository](https://github.com/skipio777/frontend-challenge/tree/main/09-social-proof-section)
- Live Site URL: [GitHub Pages](https://skipio777.github.io/frontend-challenge/09-social-proof-section/)

## My process

### Built with

- Semantic HTML5 markup (`header`, `main`, `ul`/`li`, `blockquote`)
- CSS custom properties
- Flexbox
- `:nth-child()` selectors for the staggered cards
- Multiple CSS background images
- Mobile-first media queries (tablet at 768px, desktop at 1440px)

### What I learned

- **Putting decorative patterns in the background took me the most time.** This was my first time using CSS background images.
  - At first I added the two pattern SVGs as `<img>` tags. They took up space in the layout and pushed the content about 740px down.
  - The patterns are decoration, not content, so I moved them to `body` as two background images. Each value in `background-position` pairs with the image in the same order:

    ```css
    body {
      background-image:
        url("../images/bg-pattern-top-mobile.svg"),
        url("../images/bg-pattern-bottom-mobile.svg");
      background-position:
        top left,
        bottom right;
      background-repeat: no-repeat;
    }
    ```

  - On desktop I only swap the `url()` values for the desktop files. The position and `no-repeat` are inherited from the mobile rule.

- **Staggering the cards with `:nth-child()`.** I didn't know how to move each card a different distance without adding a class to every card. `:nth-child()` selects an element by its position among its siblings, which fits a layout where the offset depends on the order.

  ```css
  .rating-card:nth-child(1) { margin-right: 96px; }
  .rating-card:nth-child(2) { margin: 0 48px; }
  .rating-card:nth-child(3) { margin-left: 96px; }
  ```

  The selector was right from the start, but the cards kept overflowing. The mobile rule `width: 100%` was still active on desktop, so every card stayed 542px wide and the margins pushed it out of its container. Setting the card width to 446px (542 − 96) fixed it.

- **Making five stars with one element.** Instead of five `<img>` tags, I used one empty `<div>` and gave it five background images of the same star, each with its own x position:

  ```css
  .rating-stars {
    width: 114.75px;
    height: 15.77px;
    background-image:
      url("../images/icon-star.svg"), url("../images/icon-star.svg"),
      url("../images/icon-star.svg"), url("../images/icon-star.svg"),
      url("../images/icon-star.svg");
    background-position-x: 0px, 24.55px, 49.1px, 73.65px, 98.2px;
    background-repeat: no-repeat;
  }
  ```

  I first tried `background-repeat: space`, but it fits as many stars as the box allows, so it showed six instead of five.

To check the result, I measured the layout at 320, 375, 767, 768, 1000, 1440, and 1920px, plus a short 1440×420 window, and confirmed there was no horizontal overflow. After cleaning up the CSS, I compared screenshots at five widths pixel by pixel and confirmed that nothing had changed.

### Continued development

- In the next challenge (Grid landing page), I will build the page layout and the 2×2 stats block with Grid line numbers (`grid-column` and `grid-row`) first. In challenge 08 I planned to try this for staggered cards, but this time I used Flexbox with `:nth-child()` margins instead.

### Useful resources

- [MDN: `:nth-child()`](https://developer.mozilla.org/en-US/docs/Web/CSS/:nth-child) - How to select an element by its position among its siblings. I used it to give each card a different offset.
- [MDN: Using multiple backgrounds](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_backgrounds_and_borders/Using_multiple_backgrounds) - How comma-separated background values pair up in order. I used it for the background patterns and the five stars.

### AI Collaboration

- I used Claude Code (Claude) as a hint-based mentor, following this challenge's `AGENTS.md`. I wrote all of the HTML and CSS myself.
- I used it for step-by-step hints when I was stuck, for explanations of concepts like CSS background images and `:nth-child()`, for measuring the page at many widths with headless Chrome and comparing it with the design, and for polishing the English in this README.
- What worked well: the measurements found problems I could not see by eye, such as a horizontal scrollbar at 320px, a breakpoint that missed the 768px tablet width, and a `main` box that was 1082px wide instead of 1110px.
- What did not work: some hints were wrong. Claude suggested `background-repeat: space` for the stars, which produced six stars. Values it measured from the design JPGs were wrong twice (card heights of 233px and 56px, which were 224px and 49px in Figma). Once it also left a test file in my project folder by mistake. I kept treating Figma as the source of truth for numbers.

## Author

- Frontend Mentor - [@skipio777](https://www.frontendmentor.io/profile/skipio777)
