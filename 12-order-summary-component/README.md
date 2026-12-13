# Frontend Mentor - Order summary card solution

This is a solution to the [Order summary card challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/order-summary-component-QlPmajDUj). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

The card summarizes a music subscription: a hero illustration, a short description, the selected plan with a link to change it, and two buttons to pay or cancel. The layout is mobile-first. The card fills the screen width on phones and stops growing at 450px. From 512px, one media query adds more space inside the card and larger text. A wavy pattern sits behind the card as a CSS background, with a separate image for mobile and desktop.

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

- See hover states for interactive elements

### Screenshot

![Screenshot of my solution at 1440px](./screenshot.jpg)
![Screenshot of my solution at 375px](./screenshot-mobile.jpg)
![Screenshot of the hover states at 1440px](./screenshot-active.jpg)

### Links

- Solution URL: [GitHub repository](https://github.com/skipio777/frontend-challenge/tree/main/12-order-summary-component)
- Live Site URL: [GitHub Pages](https://skipio777.github.io/frontend-challenge/12-order-summary-component/)

## My process

### Built with

- Semantic HTML5 markup (`main`, `h1`, `p`, `a`, `button`)
- BEM class naming
- CSS custom properties
- Flexbox
- Mobile-first workflow with one `min-width` media query
- CSS `background-image` for the decorative pattern
- `box-shadow` values taken from the Figma file
- `:hover` and `:focus-visible` states

### What I learned

- **Naming classes with BEM still takes me too long.** I spent more time choosing class names than writing the HTML. Along the way I renamed several of them so the name says what the part is:
  - `card__select` became `card__choice`, because "select" sounds like an action and is also the name of an HTML tag.
  - `card__confirm` became `card__actions`, because the group holds both "Proceed" and "Cancel", not only a confirmation.
  - `--yes` and `--no` became `--primary` and `--secondary`, which describe how important each button looks.

  I also learned that a modifier never stands alone. It goes next to the base class, inside one `class` attribute:

  ```html
  <button class="card__button card__button--primary">Proceed to Payment</button>
  ```

  When I wrote `class="card__button" class="card__button--primary"`, the browser silently ignored the second `class` attribute, and the button lost its blue background. Shared styles go on the base class, and only the differences go on the modifier. When I first put the button shadow on `card__button`, the Cancel button got a shadow too, so I moved it to `--primary`. My goal is to look at a design and write the HTML structure with good names much faster.

- **Alignment is still hard for me.** On tablet widths my card stuck to the left edge. I had written `align-content: center` on the `body`, but `align-content` only places *lines* of items, and a flex container that does not wrap has just one line, so nothing moved. `align-items` is the property that places each item. Then a second problem appeared: centering turns off the default `stretch`, so the card grew to the width of its text (up to the 450px limit) and overflowed on a 375px screen. Giving the card both a width and a limit fixed it:

  ```css
  body {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .card {
    width: 100%;
    max-width: 450px;
  }
  ```

  The card now takes the full width on small screens and stops at 450px on large ones.

- **I keep forgetting `font: inherit` on buttons.** A `<button>` does not inherit the page font. My buttons first rendered in Arial at 13.3px instead of Red Hat Display. Adding `font: inherit` to `.card__button` fixed both buttons at once, because it is on the shared base class.

I chose the tags by what each control does. "Change" leads to another page where you pick a different plan, so it is a link (`<a>`). "Proceed to Payment" and "Cancel Order" act on this order, so they are buttons. The "Change" link uses `href="#"` because there is no real plan page in this demo. The pattern behind the card is decoration, not content, so it is a CSS background on `body` instead of an `<img>`, and the media query swaps it for the desktop version.

When the JPG design and the Figma file disagreed, I followed Figma. The JPG shows an underline under "Change", but the Figma file has none. I copied the shadows straight from the Figma shadow panel, for example `0 20px 20px rgba(56, 42, 225, 0.19)` for the payment button.

To check the result, I measured the page with headless Chrome at 1440, 768, 500, 375, and 320px, and in a short 1024×420 window. The card is 450px wide at x=495 on desktop, which matches the design. Its height is 698px, and the design's is 697px. Nothing overflows at 320px. I focused the link and both buttons in headless Chrome and checked that each one matches `:focus-visible`, changes color, and shows the browser's focus outline, so keyboard users get the same feedback as mouse users. I also compared the hover colors with the design's active-states image.

### Continued development

- In my next card challenge, I will write the whole HTML skeleton first using a short list of BEM names I keep (`card__content`, `card__header`, `card__title`, `card__text`, `card__actions`, `card__button`), and rename only at the end. I want the first draft of the HTML done in one sitting, without stopping at every name.
- I will start every page with the centering setup from this project (`align-items: center` on the parent, `width: 100%` plus `max-width` on the card), and add `font: inherit` to buttons as part of my base styles, so I do not have to fix them later.
- As a next step on this page, I will add a short `transition` to the button and link hover colors so they fade instead of switching at once.

### AI Collaboration

- I used Claude Code (Claude) as a hint-based mentor, following this challenge's `AGENTS.md`. I wrote all of the HTML and CSS myself.
- I used it to review my BEM class names, to explain `align-items` and `align-content`, to measure the page with headless Chrome against the design, to take the screenshots, and to polish the English in this README.
- What worked well: measuring instead of guessing. Measuring showed that my two `class` attributes left only one class on the button, and that the card's left edge was exactly x=0 on tablets. A side-by-side test in a copy of my page showed that the Cancel button's white background was cutting off the payment button's shadow.
- What did not work: Claude measured the JPG design and said the "Change" link needed an underline, but the Figma file has none. When the two disagree, the Figma file is the source of truth.

## Author

- Frontend Mentor - [@skipio777](https://www.frontendmentor.io/profile/skipio777)
