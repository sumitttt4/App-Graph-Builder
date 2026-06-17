# App Graph Builder

A clean, responsive dashboard designed to inspect and build service dependencies across applications. Built as a frontend technical task.

## Running Locally

1. **Install node modules**
   ```bash
   npm install
   ```

2. **Start Vite development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`. MSW mock worker handles the API routing automatically in the browser.

3. **Production build**
   ```bash
   npm run build
   ```

4. **Verify TypeScript & Linting**
   ```bash
   npm run typecheck
   ```
   ```bash
   npm run lint
   ```

---

## Code Walkthrough & Design Decisions

### State Architecture
- **Server Cache (TanStack Query)**:
  Handles application metadata and layouts fetched from mock APIs. Using custom mutation hooks (`useUpdateNodeData`, `useAddNode`, `useDeleteNode`, `useAddEdge`) that write optimistically straight into the query cache. This guarantees instant updates inside ReactFlow when you drag, delete, or configure a node, rolling back automatically if a network error occurs.
- **Client UI Store (Zustand)**:
  Keeps store slices lightweight. Holds active configuration parameters: selected application ID, active node selection, and side panel layouts.

### User Interface & Canvas
- **ReactFlow Grid**:
  Configures `<Background variant={BackgroundVariant.Dots} />`. Synchronizes nodes from TanStack Query's cache while preserving browser-driven drag coordinates and focus selections.
- **Custom Nodes**:
  Differentiates regular backend microservices from SQL/NoSQL databases with server icon overlays, status pills, and AWS cost tracking.
- **Sidebar Inspector**:
  Selecting a node displays its Config & Runtime tabs. The Runtime metrics section features bi-directional synchronization between sliders and text input fields. 

### Keyboard Shortcuts
- Press `f` to auto-fit view.
- Press `Escape` to deselect nodes or close mobile layout panels.

---

## Directory Map

- `/src/components/canvas/` — ReactFlow canvas handlers and the Custom Node card.
- `/src/components/inspector/` — Sidebar inspector tabs, layout fields, and synced metrics sliders.
- `/src/components/layout/` — Shell framework containing the top control actions, rails, and responsive layout sheet drawers.
- `/src/hooks/` — Fetching operations and cache update triggers.
- `/src/store/` — Zustand store slice definitions.
- `/src/mocks/` — MSW server endpoints and mock records.
