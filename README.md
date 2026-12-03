# Career Tracker

A small app I built to keep track of my own job applications: where each one stands, who I talked to,
and which ones have gone quiet long enough that I should write back.

**Live:** https://career-tracker-zeta.vercel.app

![Dashboard](docs/dashboard.png)

## What it does

- **Pipeline view.** A bar at the top shows how many applications sit in each stage
  (Applied, HR call, Technical, Offer, Rejected, No response). The stage buttons filter the list.
- **Follow up list.** Anything still in play with no contact for 7 days shows up at the top,
  with a "Contacted" button that resets the clock.
- **Stage changes from the list.** Changing the stage also updates the last contact date,
  because a stage change means you just heard from them.
- **Guest mode.** You can use it without an account, data is kept in `localStorage`.
  When you sign up, the guest list is moved into Firestore with one batched write.
- **Accounts.** Email and password or Google, through Firebase Auth. Data syncs live with `onSnapshot`.

## Stack

React 18, TypeScript (strict), Vite, Tailwind CSS, shadcn/ui on top of Radix, react-hook-form + zod
for the form, Firebase Auth + Firestore. The landing page background is
[ShaderGradient](https://shadergradient.co) (three.js), lazy loaded so the app itself doesn't pay for it.

## Running it

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # type check + production build
npm run lint
```

## Project structure

```text
src/
├── pages/                Landing, SignIn, Dashboard, NotFound
├── components/
│   ├── dashboard/        header, pipeline, follow ups, list, form, empty/loading states
│   ├── landing/          hero gradient, product preview, tagline
│   └── ui/               shadcn components I actually use
├── hooks/useApplications.ts   all reads/writes, Firestore or localStorage depending on session
├── lib/session.tsx            auth state + guest mode in one context
└── lib/stages.ts              stage labels/colors and the follow up rule
firestore.rules           only the owner can read or write their applications
```

## Things I'd do next

- Reminder emails with a scheduled Cloud Function instead of only showing the list in the app
- Export to CSV
- Tests for `stages.ts` and the guest → account migration
