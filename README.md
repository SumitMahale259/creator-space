# Creator Space

A React frontend demo for a creator platform. It includes a landing page, a creator website preview, and a dashboard for reviewing booking requests and managing availability.

## Run locally

```bash
npm install
npm run dev
```

To create a production build, run:

```bash
npm run build
```

## Reviewer walkthrough

1. Start at `/` and select **Sign In**.
2. Use any valid email address and any non-empty password. This is a mock flow; no account or backend is created yet. The mobile flow also works with any number and six-digit code.
3. Complete the profile form. A PNG or JPG profile photo is required. Continue to the website preview, then customize its color and font or choose **Skip to Dashboard**.
4. In the dashboard sidebar, open **Bookings** to review the sample requests and upcoming calls. You can open booking details, accept a request, or decline it and undo the decline.

If there are no booking requests, an empty-state component is displayed instead:

![No Bookings Empty State](./src/assets/images/NoBookingsPage.png)
5. Choose **Manage availability & Pricing** to view and edit the example weekly hours and unavailable days.

## Main routes

| `/` | Landing page and mock sign-in flow |
| `/website-preview` | Creator website preview and style settings |
| `/dashboard` | Dashboard home |
| `/dashboard/bookings` | Booking requests and upcoming calls |
| `/dashboard/bookings/availability` | Weekly availability and booking rules |

The website preview and dashboard are reached through the onboarding flow. Profile information is held in memory, so refreshing the page restarts onboarding.

## Demo data

Booking requests and upcoming calls are generated in `src/data/bookingData.js` with sample names, messages, call types, prices, and times. Booking actions are saved in browser `localStorage` and expire after 30 minutes. The booking summary figures and website preview content are illustrative dummy data; this project does not connect to a backend or process real bookings.

## Project structure

- `src/pages/`: landing page, dashboard pages, bookings, availability, and website preview
- `src/features/`: authentication, booking, availability, and dashboard components
- `src/routes/AppRoutes.jsx`: application routes and onboarding navigation
- `src/data/`: sample booking data
- `src/services/bookingStorage.js`: browser storage for demo booking state
