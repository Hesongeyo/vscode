# CLAUDE.md

It is a mobile-based web service that matches you with the opposite gender for romantic relationships and blind dates.

# MCP Servers

## Figma Dev Mode MCP Rules

The Figma Dev Mode MCP Server provides an assets endpoint which can serve image and SVG assets.

- IMPORTANT: If the Figma Dev Mode MCP Server returns a localhost source for an image or an SVG, use that image or SVG source directly
- IMPORTANT: DO NOT import/add new icon packages, all the assets should be in the Figma payload
- IMPORTANT: do NOT use or create placeholders if a localhost source is provided

# Tech Spec

- **Development**: Next.js, TypeScript, React.js
- **Styling**: tailwindcss@4
- **API Request**: axios, @tanstack/react-query
- **Animation**: motion

# Directory Architecture

```
figma-mcp/
├── public/                          # Static assets (png, jpg, ...)
├── src/
│   ├── app/
│   │   ├── [pageName]/
│   │   │   ├── _features/
│   │   │   │   ├── ui/
│   │   │   │   │   └── # Components used in [pageName]. Name page component as [pageName]PageView.tsx (camelCase)
│   │   │   │   ├── lib/
│   │   │   │   │   ├── assets/      # SVG components with index.ts barrel file. Use SVG as TSX modules
│   │   │   │   │   └── hooks/       # Custom hooks used in [pageName]
│   │   │   ├── _entities/
│   │   │   │   ├── model/
│   │   │   │   │   └── # Types/interfaces for API (response DTO, request DTO, models). Name as types.ts or dto.ts. No `export default`
│   │   │   │   ├── api/
│   │   │   │   │   ├── axios.ts     # Axios function group
│   │   │   │   │   └── queries.ts   # React Query: use `queryOptions` from @tanstack/react-query. Mutations declared here with `MutationOptions` type annotation (no `mutationOptions` helper)
│   │   │   └── page.tsx             # Re-exports [pageName]PageView.tsx. Use `NextPage` type from 'next'
│   │   └── page.tsx
│   ├── shared/
│   │   ├── components/              # Shared components (e.g. Button, Input) used across pages — implement flexibly for reuse
│   │   └── hooks/                   # Shared hooks used across pages
```

# Avoid Patterns

- Do not use `any` type. Define interfaces or types in `[featurePageName]/types.ts` and export them
- Prefer `gap` or empty `h-{}` divs over margin/padding for spacing
- If a component file exceeds 150 lines, split hooks or sub-components into separate modules
- Do not use `React.[module]` pattern — import named exports directly (e.g. `import { useState } from 'react'`)
- Do not use inline functions — declare named handler functions following the `handle{Target}{EventName}` convention (e.g. `handleCTAButtonClick`, `handleAgeInputChange`)
- Do not use inline style (no `style={{}}`)
- For assets, copy SVG code from Figma and convert to an SVG component — do not create asset files manually
- Avoid `relative` and `absolute` positioning — use Tailwind `flex` and `grid` utilities instead

# Implement

- Each page is managed via `[pageName]` directory in `src/app`
- When implementing a page, follow the Directory Architecture rules above
- Declare models and API files per page; inspect the Figma design to determine what data is necessary
- If a component is likely to be reused (e.g. Button, Input), implement it in `shared/components` with flexible props
