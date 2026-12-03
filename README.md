# GoTravel Landing Page

A responsive, fully static landing page for **GoTravel**, a fictional travel platform for booking all-inclusive vacation packages. Built with React 19, Vite 6, Tailwind CSS v4 and Motion.

The site has no backend, database or analytics. All content ships with the bundle, so it can be hosted on any static file host.

## Features

- **Pixel-matched to the design.** The layout follows the mockups in [`GoTravel Landing Page/`](./GoTravel%20Landing%20Page) at 1920px (desktop) and 393px (mobile), with responsive breakpoints in between.
- **Sections:** navigation with dropdowns, hero with benefits, travel steps with animated ratings, services, latest news, the "Explore more" location carousel, the Frequent Traveler sign-up form, testimonials and the footer.
- **Mobile menu:** slide-in panel with collapsible dropdowns.
- **Location carousel:** shows 6 cards at a time and moves 3 per click. A button turns grey when it is disabled.
- **Sign-up form:** validates input in the browser, then shows "Submitting..." and "Success!" before it resets. Nothing is sent anywhere. See [Form behaviour](#form-behaviour).
- **Motion:** in-view animations for the blog posts, location cards and rating badges, and an animated rating counter.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React 19](https://react.dev) + TypeScript | UI |
| [Vite 6](https://vite.dev) | Dev server and build |
| [Tailwind CSS v4](https://tailwindcss.com) | Styling (theme tokens in `src/index.css`) |
| [Motion](https://motion.dev) | Animations |
| ESLint + Prettier (with the Tailwind plugin) | Linting and formatting |

## Getting started

Requires **Node.js 18+** (20 or 22 recommended).

```bash
npm install
npm run dev       # start the dev server and open http://localhost:5173
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check (`tsc -b`) and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Build, then open the production preview |

## Project structure

```
.
├── GoTravel Landing Page/     # Design mockups (reference only, not shipped)
├── public/                    # Static assets served from "/"
│   ├── hero.webp
│   ├── swimmingDudes.webp
│   ├── blogs/                 # News images
│   ├── headshots/             # Testimonial and rating avatars
│   └── locations/             # "Explore more" card images
├── src/
│   ├── App.tsx                # Page composition (section order)
│   ├── main.tsx               # React entry point
│   ├── index.css              # Tailwind import and theme tokens
│   ├── components/
│   │   ├── Navigation/        # Desktop nav, dropdowns, mobile menu
│   │   ├── Hero/              # Hero banner and benefit cards
│   │   ├── Steps/             # "Travel to make sweet memories" and ratings
│   │   ├── Services/          # Services row
│   │   ├── News/              # "Latest news from us" blog posts
│   │   ├── ExploreMore/       # Location carousel and cards
│   │   ├── Testimonials/      # Testimonial cards
│   │   ├── Icons/             # Inline SVG icon components
│   │   ├── FrequentTravelers.tsx  # Sign-up form
│   │   └── Footer.tsx
│   ├── contexts/
│   │   └── MobileMenuContext.tsx  # Open/closed state for the mobile menu
│   ├── hooks/
│   │   └── useFormAndValidation.tsx   # Form values and validation
│   └── utils/
│       ├── content.tsx        # All page content (edit text and data here)
│       ├── contentTypes.tsx   # TypeScript types for the content
│       ├── constants.ts       # Carousel and form timing constants
│       └── formatDate.ts      # "2024-11-19" → "Nov 19, 2024"
├── index.html
└── vite.config.ts
```

## Editing content

All copy and data live in [`src/utils/content.tsx`](./src/utils/content.tsx), so you do not need to touch the components:

| Export | Section |
| --- | --- |
| `navigationLinks` | Top navigation and mobile menu (with dropdowns) |
| `heroBenefits` | The three hero benefit cards |
| `steps` | The numbered steps |
| `services` | The services row |
| `blogPosts` | Latest news. Dates use ISO format (`YYYY-MM-DD`). |
| `locations` | "Explore more" cards |
| `testimonials` | Testimonial cards |
| `footerCols`, `footerSocials` | Footer columns and social links |

Images go in `public/` and are referenced from the site root, for example `"/locations/nusaPenida.webp"`.

### Tunable constants

[`src/utils/constants.ts`](./src/utils/constants.ts):

| Constant | Default | Meaning |
| --- | --- | --- |
| `LOCATION_CARDS_SHOWN` | `6` | Location cards visible at once |
| `LOCATION_CARDS_STEP` | `3` | Cards moved per arrow click |
| `FORM_PENDING_DURATION` | `800` ms | How long "Submitting..." is shown |
| `FORM_STATE_DURATION` | `1250` ms | How long "Success!" is shown before the form resets |

## Responsive breakpoints

The components use Tailwind's desktop-first `max-*` variants. Two breakpoints are custom and defined in `src/index.css`:

| Variant | Applies below |
| --- | --- |
| `max-3xl` | 1750px (custom) |
| `max-2xl` | 1536px |
| `max-xl` | 1280px |
| `max-lg` | 1024px (mobile menu replaces the desktop nav) |
| `max-mdlg` | 800px (custom) |
| `max-md` | 768px |
| `max-sm` | 640px |

The page is tested from 320px to 1920px wide with no horizontal scrolling.

## Form behaviour

The Frequent Traveler form is front-end only:

1. Full name and email are validated with native HTML constraints, and errors appear under each field.
2. The promotional-email checkbox must be ticked before the form submits.
3. The button shows **Submitting...**, then a green **Success!**, and then the form resets.

**No data is stored or sent.** To collect sign-ups, replace the simulated flow in `handleSubmit` in [`FrequentTravelers.tsx`](./src/components/FrequentTravelers.tsx) with a call to your form service (Formspree, a serverless function, etc.).

## Deployment

`npm run build` writes a static site to `dist/`, which you can upload to any static host.

**Vercel:** import the repository. The Vite preset is detected automatically:

- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: none

The design mockups folder is excluded from Vercel uploads by `.vercelignore`.

## Design reference

[`GoTravel Landing Page/`](./GoTravel%20Landing%20Page) contains the source mockups:

- `Desktop - 1920px.png` and `Mobile 393px.png`: full page
- `Desktop - 3 More Locations.png`: carousel after one "next" click
- `Desktop - Form Success.png`: form success state
- `Mobile - Mobile Menu*.png`: mobile menu, closed and with Services open
- `Desktop - Explore More Loading Error.png`: legacy error state, unused now that the data is static
