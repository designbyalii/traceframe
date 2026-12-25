# Traceframe

Marketing site for Traceframe, a fictional error-tracking tool. Designed in Figma and built with React, TypeScript and plain CSS.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

    npm install      # once, downloads the libraries
    npm run dev      # opens a local version that updates as you edit
    npm run build    # makes the finished site in dist/

## Where things are

| Folder | What it holds | In Figma terms |
| --- | --- | --- |
| `src/App.tsx` | The page: a list of sections, top to bottom | The page frame |
| `src/sections/` | One file per section, each with a matching `.css` | Section frames |
| `src/components/` | Pieces used more than once, such as `Button` | Components and variants |
| `src/styles/tokens.css` | Colors, fonts, spacing, corner radius | Variables |

## Five ideas that explain most of the code

1. **A component is a function that returns markup.** `<Button variant="text">` is a component with a variant, like in Figma.
2. **Content sits in a list at the top of the file.** The three pricing cards are one card drawn three times from the `plans` list in `Pricing.tsx`.
3. **State is what the page remembers.** In `Features.tsx`, `active` holds the open tab. Changing it redraws the page.
4. **Flex and grid are auto layout.** `gap` and `padding` mean the same as in Figma.
5. **`@media` blocks are the phone and tablet versions.** They sit at the bottom of each CSS file.

## Try this first

1. In `tokens.css`, change `--green` and see where it shows up.
2. In `Pricing.tsx`, change a price.
3. In `Stats.css`, change `6s` to `3s` in `stats-fill 6s` and watch the stats move faster.
4. In `ScrambleCode.tsx`, change `hold` and `scribble` to pace the code beside the hero card.

## Still to do

- Three of the four quotes in `Testimonials.tsx` are invented samples. Replace them with real ones if Traceframe becomes a real product.
- Links to pages that don't exist yet (Sign In, Changelog, About and so on) go to the top of the page.
- The colored glows are CSS gradients that approximate the photos in Figma.
