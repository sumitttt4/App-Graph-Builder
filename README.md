# App Graph Builder

A responsive graph visualization UI for inspecting service dependencies across applications. Built as a take-home assignment.

## Setup

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # production build
npm run preview    # preview production build
npm run lint       # ESLint check
npm run typecheck  # TypeScript strict check
```

> The MSW service worker is initialized automatically in development — no extra setup needed.

## Features

- **Canvas** — ReactFlow with dotted background, drag, zoom/pan, fit-view, node connect
- **3 mock apps** — E-Commerce Platform, Internal Dashboard, Data Pipeline; each with its own graph
- **Service nodes** — two types (Service / Database) with CPU/Memory sliders, status badge (Healthy / Degraded / Down), AWS cost label
- **Node Inspector** — right panel shows on node select; Config tab (name, description, type) and Runtime tab (status, synced CPU + Memory slider ↔ numeric input)
- **Add Node** — creates a new Service node at the center of the viewport
- **Delete node** — select + `Delete` or `Backspace` key; connected edges are removed automatically
- **Mobile drawer** — right panel becomes a slide-over Sheet on `< sm` screens; opens automatically on node select
- **Mock API error toggle** — top-bar button sets `sessionStorage` flag; queries immediately refetch to show the error state
- **TanStack Query caching** — graph refetches only on app change; optimistic mutations keep local state in sync without round-trips

## Key Decisions

**Optimistic mutations via TanStack Query cache** — instead of maintaining a parallel local ReactFlow state for node edits/additions/deletions, all mutations write directly into the query cache (`setQueryData`). ReactFlow's `useEffect` syncs from the cache, preserving local drag positions and selection state.

**Zustand for UI-only state** — server data lives in TanStack Query; Zustand holds only `selectedAppId`, `selectedNodeId`, `isMobilePanelOpen`, and `activeInspectorTab`. No derived data is over-stored.

**MSW for mock APIs** — `GET /api/apps` and `GET /api/apps/:appId/graph` are intercepted by a service worker with simulated 500–800 ms latency. The error toggle lets reviewers observe loading/error states on demand.

**Slider ↔ input sync** — both controls share the same `localData` state, which is optimistically written to the query cache on every change so the node card updates in real time.

**Node type styling** — `CustomNode` renders a `Database` or `Server` icon and different accent color depending on `data.type`, giving visual differentiation without a second node registration.

## Known Limitations

- Node positions are not persisted — refreshing the page resets to the initial layout from mock data.
- Connecting two nodes always creates an animated `smoothstep` edge regardless of node type.
- The MSW error toggle triggers a full `queryClient.invalidateQueries()`, which also briefly invalidates the app list.
- No back-end; all data is in-memory mock.
