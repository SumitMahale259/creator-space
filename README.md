# Lo-Fi Landing Page

A responsive React + Vite implementation of the supplied lo-fi landing page.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Component structure

```text
src/
├── components/
│   ├── Button/
│   │   ├── Button.jsx
│   │   └── Button.css
│   ├── HeroSection/
│   │   ├── HeroSection.jsx
│   │   └── HeroSection.css
│   ├── ImagePlaceholder/
│   │   ├── ImagePlaceholder.jsx
│   │   └── ImagePlaceholder.css
│   ├── Navbar/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   └── SignInModal/
│       ├── SignInModal.jsx
│       └── SignInModal.css
├── styles/
│   └── global.css
├── App.jsx
└── main.jsx
```

## Notes

- The logo and hero image are intentionally placeholders, matching the supplied wireframe.
- The Sign In button opens a basic modal shell. Add your form fields and authentication flow in `SignInModal.jsx`.
- The date navigation and hero CTAs are anchor links for now. Update their destinations when the related sections/routes are ready.
- The Join as a Creator button is a visual placeholder until its destination or flow is defined.
