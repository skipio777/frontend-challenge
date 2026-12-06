# Frontend Mentor - NFT preview card component solution

This is a solution to the [NFT preview card component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/nft-preview-card-component-SbdUL_w0U). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

The card previews an NFT: an image that shows a view icon when you hover over it, a title and a short description, the price and the time left, and the creator. The card is a single Flexbox column that grows up to 350px wide, so the same layout works on mobile and desktop without any media queries.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout depending on their device's screen size
- See hover states for interactive elements

### Screenshot

![Screenshot of my solution at 1440px](./screenshot.jpg)
![Screenshot of my solution at 375px](./screenshot-mobile.jpg)
![Screenshot of the hover state with the image overlay at 1440px](./screenshot-active.jpg)

### Links

- Solution URL: [GitHub repository](https://github.com/skipio777/frontend-challenge/tree/main/11-nft-preview-card-component)
- Live Site URL: [GitHub Pages](https://skipio777.github.io/frontend-challenge/11-nft-preview-card-component/)

## My process

### Built with

- Semantic HTML5 markup (`main`, `h1`, `p`, `hr`)
- BEM class naming
- CSS custom properties
- Flexbox
- `position: relative` and `position: absolute` for the image overlay
- `:hover` and `:focus-visible` states
- Mobile-first layout with `max-width` (no media queries needed)

### What I learned

- **This was my first time using BEM.** Every class starts with the block name, `card`, followed by two underscores and what the element is: `card__title`, `card__profile`, `card__divider`.
  - I named classes by what they mean, not by where they sit. I renamed `card__stat` to `card__summary` because the group holds the title, description, and price, not statistics. I renamed `card__info-content` to `card__info-item` because it is one of two repeated items.
  - Elements that look the same share one class. Both links (the title and the creator's name) use `card__link`.
  - I first styled the divider with the tag selector `hr`. That would also change every other `hr` on a page this card is placed on, so I gave it its own class, `card__divider`.

- **I stacked the overlay on the image with `position: absolute` and `opacity`.** The image link is the reference box (`position: relative`). The overlay covers it completely and stays invisible until the link is hovered or focused. Adding `:focus-visible` on the link means keyboard users see the overlay too, not only mouse users:

  ```css
  .card__image {
    position: relative;
    overflow: hidden;
    border-radius: 8px;
  }
  .card__image-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }
  .card__image-overlay:hover,
  .card__image:focus-visible .card__image-overlay {
    opacity: 1;
  }
  ```

- **Merging the two icon classes squashed the Ethereum icon.** I gave both icons one class, `card__icon`, with `width: 16px` and `height: 16px`. The clock icon is square (17×17), but the Ethereum icon is tall and narrow (11×18), and its SVG file has no `viewBox`. The browser stretched it to fill the square box, so the diamond came out almost square. I removed the size from the shared class so each icon uses its own SVG size. A shared class only works when every element can take the same rules.

- **Flex children do not need `display: block`.** Children of a flex container are already laid out as blocks, so `display: block` on the icons and the avatar did nothing. The main image still needs it, because its parent is the link, not a flex container. Without it, the image is treated like text and a small gap appears below it.

I chose the HTML tags by what each part is. The whole image is a link, so `<a>` wraps it. The title stays a heading (`h1`) with the link inside it. The creator's name is a link inside the sentence "Creation of Jules Wyvern", so it stays inline in a `p`. The `hr` marks the break between the NFT details and the creator. The main image has descriptive alt text, and the icons and avatar use `alt=""` because the text next to them already says the same thing.

To check the result, I measured the page with headless Chrome at 1440, 375, and 320px. The card width matches the design (350px at 1440px, 327px at 375px), and nothing overflows at 320px. I checked that moving to the image with the Tab key shows the overlay. After cleaning up the CSS, I compared the position of every element and the screenshots before and after, and the only change was the clock icon becoming 1px larger.

### Continued development

- As a next step on this page, I will add a short `transition` to the overlay's `opacity` so it fades in instead of appearing at once. I will use the same fade on the hover states of my next card challenge.
- `card__value-text` and `card__deadline-text` have the same font size and differ only in color and weight. Next time I will try a BEM modifier (for example `card__info-text--value`) instead of two separate classes.

### AI Collaboration

- I used Claude Code (Claude) as a hint-based mentor, following this challenge's `AGENTS.md`. I wrote all of the HTML and CSS myself.
- I used it for hints when I was stuck, for reviewing my BEM class names, for suggesting the alt text for the main image, for measuring the page with headless Chrome, and for polishing the English in this README.
- What worked well: measuring before and after each change caught my mistakes. When I moved `border-radius`, a corner pixel check showed the image corners had become square again. A before-and-after comparison caught the squashed Ethereum icon.
- What did not work: Claude told me the image link needed `display: block`. Measuring showed it was already a block, because it is a flex child, so that line was not needed.

## Author

- Frontend Mentor - [@skipio777](https://www.frontendmentor.io/profile/skipio777)
