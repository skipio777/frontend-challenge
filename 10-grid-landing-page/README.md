# Frontend Mentor - Grid landing page solution

This is a solution to the [Grid landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/grid-landing-page). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

The page is a landing hero for a fictional education nonprofit: a headline and description next to four impact stats, with a thin nav bar above and a footer strip below. It is built mobile-first with CSS Grid, and the navigation menu opens and closes with a small amount of JavaScript at every screen size.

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

- View the optimal layout for the page depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Open and close the navigation menu at any screen size (optional JavaScript)

### Screenshot

![Screenshot of my solution at 1440px](./screenshot.jpg)
![Screenshot of my solution at 768px](./screenshot-tablet.jpg)
![Screenshot of my solution at 375px](./screenshot-mobile.jpg)
![Screenshot of the open menu at 375px](./screenshot-mobile-menu.jpg)

### Links

- Solution URL: [GitHub repository](https://github.com/skipio777/frontend-challenge/tree/main/10-grid-landing-page)
- Live Site URL: [GitHub Pages](https://skipio777.github.io/frontend-challenge/10-grid-landing-page/)

## My process

### Built with

- Semantic HTML5 markup (`header`, `nav`, `main`, `section`, `footer`)
- CSS custom properties
- CSS Grid for the page layout (one column on mobile, two at 768px, three at 1285px)
- Flexbox inside the cards, header, and footer
- `position: absolute` and `position: fixed` for the menu panel and the dark overlay
- Mobile-first media queries
- Vanilla JavaScript (`addEventListener`, `classList`, `keydown`)
- ARIA attributes on the menu button (`aria-expanded`, `aria-label`)

### What I learned

- **This was my first time using JavaScript, so most of my time went into learning the concepts.** I learned them one at a time, in this order: find an element, listen for a click, add and remove a class, then group the steps into a function. A few mistakes taught me the most.
  - I wrote `("Escape")` as the event listener's parameter. That is a syntax error, and a syntax error stops the whole file, so the menu button broke too. The parameter is only a name for the event. The key is checked inside the listener with `e.key === "Escape"`.
  - I wrote `!header.classList.toggle("is-open")` when I meant `!header.classList.contains("is-open")`. `toggle` changes the class, so the menu opened and then closed again right away. `contains` only checks it.
  - My first version toggled the scroll lock on its own, apart from the menu. It stayed in sync only because both started closed. Now one function sets all four parts of the menu state from the same value:

  ```js
  function setMenu(isOpen) {
    navbarButton.setAttribute("aria-expanded", isOpen);
    const ariaLabel = isOpen ? "Close menu" : "Open menu";
    navbarButton.setAttribute("aria-label", ariaLabel);
    body.classList.toggle("scroll-lock", isOpen);
    header.classList.toggle("is-open", isOpen);
  }

  navbarButton.addEventListener("click", () => {
    const isOpen = !header.classList.contains("is-open");
    setMenu(isOpen);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMenu(false);
    }
  });
  ```

- **Using `position` to show the menu panel was the hardest part.**
  - At first I gave the panel `position: absolute` without a positioned parent. It was placed against the whole page, so it covered the top bar and stuck out past the right edge. Adding `position: relative` to `header` made the header its reference box, so the panel now sits right below it.
  - The dark overlay behind the menu also started as `absolute` with `height: 100vh`. When I scrolled, it moved up with the page and left the bottom of the screen uncovered. `position: fixed` attaches it to the screen instead. Then I set all four sides (`top`, `right`, `bottom`, `left`) instead of a height, so it always fills the area below the header.
  - From 768px, the panel is a fixed column on the right edge:

  ```css
  @media (min-width: 768px) {
    .navbar-panel {
      position: fixed;
      left: auto;
      right: 0;
      bottom: 0;
      width: 396px;
    }
  }
  ```

To check the result, I measured the page with headless Chrome at 375, 768, 1285, and 1440px with the menu both open and closed. I tested the scroll lock with a real mouse-wheel event and the Escape key with and without the menu open. After cleaning up the CSS, I compared the position and size of every element before and after the cleanup in those eight cases and confirmed that nothing had moved.

In my last README I planned to use Grid line numbers (`grid-column` and `grid-row`) here. I ended up using `span` instead (`grid-column: span 2` at 768px, `grid-row: span 2` at 1285px), because the headline cell only needed to stretch across the other cells.

### Continued development

- I want to use JavaScript more freely. As a next step on this page, I will close the menu when the dark overlay is clicked by reusing `setMenu(false)`. I will also move keyboard focus into the menu when it opens and keep Tab inside it until it closes.

### AI Collaboration

- I used Claude Code (Claude) as a hint-based mentor, following this challenge's `AGENTS.md`. I wrote all of the HTML, CSS, and JavaScript myself.
- I used it for step-by-step hints when I was stuck, for plain explanations of new JavaScript concepts (functions, events, `classList`), for measuring the page with headless Chrome, and for polishing the English in this README.
- What worked well: checking the diff before each commit caught two problems I had missed, a test `is-open` class left in the HTML and a `</ul>` I had deleted by accident.
- What did not work: some guidance was wrong. Claude said I could turn off the Optical Size option on the Google Fonts page, but it cannot be turned off, so I edited the font URL by hand. Its first scroll-lock check used `window.scrollTo()`, which still scrolls even with `overflow: hidden`, so the result was not valid until it tested with a real mouse-wheel event.

## Author

- Frontend Mentor - [@skipio777](https://www.frontendmentor.io/profile/skipio777)
