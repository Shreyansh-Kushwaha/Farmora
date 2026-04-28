# Smart Farming Advisor

AI-powered farm operations dashboard for Indian growers — disease detection, irrigation,
fertilizer, weather, pest forecasting, yield prediction, market prices, and expenses, in one app.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + custom design tokens (leaf / soil palette, dark mode)
- **shadcn/ui**-style primitives (Radix-based, in `src/components/ui`)
- **Recharts** for data viz
- **Sonner** for toasts
- **Zod** for API validation
- **Pluggable AI layer** (mock by default — Gemini / OpenAI / OpenRouter ready to wire up)

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

`npm run build` produces a clean production build with no API keys required.

## Routes

| Route               | Description                                             |
| ------------------- | ------------------------------------------------------- |
| `/`                 | Landing page                                            |
| `/features`         | Marketing — feature catalog                             |
| `/dashboard`        | Daily ops dashboard (metrics + widgets)                 |
| `/diagnose`         | Photo upload → AI disease diagnosis                     |
| `/irrigation`       | Smart watering planner with weekly schedule chart       |
| `/fertilizer`       | Soil-test → tailored fertilizer plan                    |
| `/weather`          | 7-day forecast + spray suitability                      |
| `/pests`            | Pest risk forecast with prevention windows              |
| `/yield`            | Yield + revenue estimate, season comparison             |
| `/market`           | Live mandi prices, sell/hold guidance                   |
| `/expenses`         | Profit/loss + category breakdown                        |
| `/alerts`           | Notifications feed                                      |
| `/settings`         | Profile, farm, language, notifications                  |
| `/admin`            | Platform analytics                                      |

API: `/api/diagnose`, `/api/irrigation`, `/api/fertilizer` (POST, JSON, validated with Zod).

## Project layout

```
src/
├── app/
│   ├── (app)/              # Authenticated dashboard layout (sidebar + header)
│   ├── (marketing)/        # Marketing pages
│   ├── api/                # Route handlers
│   ├── layout.tsx          # Root layout — fonts, theme, toaster
│   ├── page.tsx            # Landing
│   └── globals.css         # Design tokens
├── components/
│   ├── ui/                 # Buttons, cards, badge, dialog, ...
│   ├── shell/              # Sidebar, header, logo
│   ├── dashboard/          # Metric cards, widgets
│   ├── charts/             # Recharts wrappers
│   └── landing/            # Landing-specific components
├── lib/
│   ├── ai/                 # Pluggable AI layer (mock + adapter slots)
│   ├── mock/               # Realistic seed data
│   ├── types.ts            # Shared types
│   └── utils.ts            # cn(), formatters
```

## Wiring real services

The AI layer is provider-agnostic — set `AI_PROVIDER` in `.env.local` and add the matching
adapter in `src/lib/ai/providers/`. The `mock` provider is the reference implementation.

**MongoDB Atlas:** types in `src/lib/types.ts` map directly to documents. The mock data layer
in `src/lib/mock/data.ts` can be swapped out for repository functions reading from Mongo —
no other code changes required.

## What's intentionally not done yet

This is a vertical slice — solid foundation, premium UI, working interactivity in the four
hero modules (Dashboard, Diagnose, Irrigation, Weather, Fertilizer). Pests / Yield / Market /
Expenses / Alerts / Settings / Admin are fully designed and data-driven, but use static mock
data rather than form-driven AI calls. Auth (Clerk/NextAuth), Mongo Atlas, file storage
(UploadThing), and i18n (next-intl) are scaffolded into the architecture but not wired —
each is a deliberate next step.
