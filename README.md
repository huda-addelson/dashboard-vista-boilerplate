# Vista Dashboard

Vista Dashboard is a modern Next.js foundation with a responsive application shell and a complete base UI showcase. The project intentionally ships without business features, authentication, or database coupling.

## Included

- Next.js 15 App Router and React 19
- Strict TypeScript
- Tailwind CSS 4 with semantic design tokens
- Light and dark themes through `next-themes`
- Accessible Radix UI overlays and selection controls
- TanStack Query provider for future server state
- Zustand stores for application-shell state
- Axios API client foundation
- Responsive desktop sidebar and mobile drawer
- Search command menu with `Ctrl/Cmd + K`
- Base UI showcase at `/dashboard`
- Functional local profile and settings pages
- Self-hosted Manrope Variable typography

## UI Inventory

The UI inventory renders its primitives across dedicated routes:

- Typography, semantic colors, radius, elevation, and spacing
- Buttons, badges, cards, avatars, tabs, and dropdown menus
- Inputs, textareas, selects, checkboxes, switches, and choice cards
- Alerts, progress bars, skeletons, toasts, tooltips, popovers, and modals
- Confirmation dialogs, tables, pagination, empty states, and metadata lists

Routes: `/foundations`, `/components`, `/forms`, `/feedback`, and `/data-display`.

### Typography

Reusable typography primitives live in `components/ui/typography.tsx`:

```tsx
import { Eyebrow, Heading, InlineCode, Text } from "@/components/ui/typography";

<Eyebrow>Analytics</Eyebrow>
<Heading level={1} size="display" balance>
  Make complex data clear.
</Heading>
<Text size="md" tone="muted">
  Semantic HTML and visual sizing stay independent.
</Text>
<InlineCode>npm run build</InlineCode>
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route redirects to `/dashboard`.

Account routes are available at `/profile` and `/settings`. Their values persist locally and are ready to replace with API-backed data later.

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Adding a Feature

Create a folder under `features/` and keep domain concerns together:

```text
features/example/
├── api/
│   ├── example.service.ts
│   ├── example.query.ts
│   └── example.mutation.ts
├── components/
│   └── example-view.tsx
├── schemas/
│   └── example.schema.ts
├── types/
│   ├── example.type.ts
│   ├── create-example.dto.ts
│   └── update-example.dto.ts
├── utils/
│   └── example.utils.ts
└── index.ts
```

Pages should stay thin: export route metadata and render the feature view. Put reusable visual primitives in `components/ui`, reusable application patterns in `components/common`, and domain-specific components inside the feature.

See [`PROJECT_STRUCTURE.md`](./PROJECT_STRUCTURE.md) for the complete directory map.
