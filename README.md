# Holy Family Novena Prayer Group

A Catholic ministry website built with React, Vite, Tailwind CSS and React Router.

## Tech stack

- React 19 + Vite
- JavaScript and JSX only
- Tailwind CSS v4 (design tokens in `src/index.css`)
- React Router
- Lucide React icons
- React Helmet Async for page titles and descriptions

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About Us |
| `/founder` | Our Founder |
| `/ministry` | Our Ministry |
| `/programs` | Programs |
| `/novenas` | Novenas |
| `/gallery` | Gallery |
| `/news` | News and Updates |
| `/donate` | Support Our Mission |
| `/contact` | Contact Us |
| `/letters-to-god` | Letters to God |

## Brand tokens

The approved palette and typography are defined once in `src/index.css`:

- Bright Red `#FF0000` — primary identity, accents, rules, active states
- Deep Red `#BC0202` — buttons, cards and interactive elements
- Dark Red `#830000` — deeper section surfaces and depth
- Black `#000000` — foundation, header, footer and selected dark surfaces

Neutrals:

- White `#FFFFFF` — primary page background and cards
- Mist `#F4F4F4` — quiet section and placeholder surface

Headings: Cormorant Garamond. Body: Inter.

Use the Tailwind tokens (`bg-red`, `text-deep-red`, `bg-dark-red`, `bg-black`, `bg-mist`, etc.) rather than new colour values. Keep bright red for accents and detail; use deep red where white text must sit on a filled control, and white or black text chosen by contrast. The palette has no gold, yellow, blue or gradients.

## Replacing image placeholders

`src/components/ui/ImagePlaceholder.jsx` accepts an optional `src` and `alt`. When an
approved photograph is available, pass it to the existing placeholder and the layout
continues to work without changes:

```jsx
<ImagePlaceholder
  label="Holy Family hero photograph"
  src="/images/hero.jpg"
  alt="Families gathered for prayer"
  className="h-[clamp(280px,52vh,500px)] rounded-t-[48%]"
/>
```

Gallery items are defined in `src/pages/Gallery.jsx`; add `src` and `alt` to any item
in the `galleryItems` array.

## Content awaiting confirmation

The website intentionally keeps the following items marked as placeholders rather than
inventing details:

- The founder’s approved biography, welcome message and portrait.
- Official contact details (email, phone and physical address).
- Donation account details, payees and payment instructions. The site does not process
  payments and has no payment gateway.
- News articles, event dates and schedules.
- Authentic photographs of ministry gatherings, members and events.
