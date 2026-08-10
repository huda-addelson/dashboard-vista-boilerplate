# Project Structure

The organization follows the same feature-oriented boundaries as `finance-dashboard`, while omitting auth, Supabase, and business domains until they are required.

```text
dashboard-boilerplate/
├── app/
│   ├── (dashboard)/
│   │   ├── dashboard/page.tsx       # Thin route entry
│   │   ├── foundations/page.tsx
│   │   ├── components/page.tsx
│   │   ├── forms/page.tsx
│   │   ├── feedback/page.tsx
│   │   ├── data-display/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── settings/page.tsx
│   │   ├── layout.tsx               # Dashboard shell boundary
│   │   └── loading.tsx
│   ├── api/health/route.ts          # Minimal API example
│   ├── error.tsx
│   ├── globals.css                  # Tokens, themes, and global utilities
│   ├── layout.tsx                   # Metadata and global providers
│   ├── loading.tsx
│   ├── manifest.ts
│   ├── not-found.tsx
│   └── page.tsx                     # Redirect to dashboard
├── components/
│   ├── common/                      # Reusable application patterns
│   ├── layout/                      # Sidebar, navbar, and shell
│   ├── shared/                      # Small cross-domain compositions
│   └── ui/                          # Design-system primitives
├── config/                          # Runtime-neutral application config
├── constants/                       # Routes and navigation definitions
├── features/
│   ├── dashboard/                   # Dashboard overview
│   ├── profile/                     # Profile form, schema, type, and store
│   ├── settings/                    # Dashboard preference screens
│   └── ui-inventory/                # Base UI pages and showcase fixtures
├── hooks/                           # Generic client hooks
├── lib/                             # API, query client, and utilities
├── providers/                       # Theme and server-state providers
├── public/                          # Static brand assets
├── store/                           # Cross-layout Zustand state
├── types/                           # Shared contracts
├── .env.example
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Dependency Direction

```text
app routes
  -> features
     -> components/common + components/ui
     -> feature api/types/schemas/utils
  -> providers

feature service
  -> lib/api-client
     -> app/api route handler
        -> future backend or database adapter
```

## Placement Rules

1. Keep route files thin and free from domain implementation.
2. Keep feature-specific UI, state, validation, and API contracts together.
3. Put only broadly reusable visual primitives in `components/ui`.
4. Use semantic CSS tokens instead of hard-coded product colors.
5. Add global state only when it must survive feature navigation.
6. Use TanStack Query for server state and Zustand for local application-shell state.
7. Export a deliberate feature surface through its `index.ts`.
