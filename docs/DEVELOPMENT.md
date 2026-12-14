# Development Guide, Ownership & Workflow — Tech & Gadget Store

> **Status:** Initial Planning Proposal (Pending Team Review & Sign-Off)  
> **Organization:** ASTU Excellence Club — Development Division (Group 2)  
> **Course:** React.js Capstone Project  
> **Repository:** [https://github.com/lemi-fayera/AEC_Tech_and_Gadget-Store.git](https://github.com/lemi-fayera/AEC_Tech_and_Gadget-Store.git)

---

## 1. File Ownership & Team Responsibilities

Every file has a primary owner so the three developers can work in parallel with minimal merge conflicts. All three members actively write application code.

### 1.1 Lemi Fayera — Team Leader & Active Developer

**Primary Responsibility:** Project initialization, centralized API integration, application routing, shared layout/UI, and active feature integration.

| File | Responsibility |
|---|---|
| `package.json` | Project dependencies and npm scripts |
| `vite.config.js` | Vite configuration |
| `index.html` | HTML entry |
| `db.json` | Initial local database seed (6+ starter gadgets with string IDs) |
| `.env.example` & `.gitignore` | Environment variable template and Git ignore rules |
| `src/main.jsx` | React application entry point, Bootstrap imports, and `BrowserRouter` |
| `src/App.jsx` | Application routing (`/`, `/item/:id`, `/add`, `*`) |
| `src/layouts/MainLayout.jsx` | Shared application layout (`Navbar`, `<Outlet />`, `Footer`) |
| `src/services/productService.js` | Centralized API and CRUD operations (`fetch()` + `async/await`) |
| `src/components/Navbar.jsx` | Top navigation using React Router `<Link>` / `<NavLink>` |
| `src/components/Footer.jsx` | Shared application footer |
| `src/styles/custom.css` | Global custom styling alongside Bootstrap |
| `src/utils/formatters.js` | Price, specification, and category formatting utilities |
| `README.md` | Main project documentation |

**Balanced Development, Leadership & Collaboration Responsibilities:**
- **Hands-On Development:** Personally implement, understand, and explain every assigned foundation, layout, routing, utility, and `productService.js` file during development and Demo Day.
- **Technical Leadership:** Establish architecture, define shared component interfaces with Duguma and Abinet, and review pull requests constructively.
- **Collaborative Integration:** Connect Duguma's and Abinet's independently implemented features into the main application—integrating, debugging, and testing together **without rewriting teammates' code**.

---

### 1.2 Duguma Firomsa — Product Listing & Discovery Developer

**Primary Responsibility:** Product display, search, and filtering.

| File | Responsibility |
|---|---|
| `src/pages/HomePage.jsx` | Product listing page (`useEffect(..., [])`), live search & filter state |
| `src/components/ProductCard.jsx` | Individual product card with `<Link>` to `/item/:id` |
| `src/components/SearchFilterBar.jsx` | Controlled live search input and category/stock filters |
| `src/components/StockBadge.jsx` | Reusable stock status indicator (`In Stock` / `Out of Stock`) |
| `src/components/LoadingSpinner.jsx` | Shared Bootstrap loading interface |
| `src/pages/NotFoundPage.jsx` | 404 Not Found page with `<Link to="/">` |

**Additional Responsibilities:**
- Maintain consistent responsive product card display and empty search/catalog states.
- Coordinate component interfaces (`LoadingSpinner`, `StockBadge`, `productService` usage) with Lemi.
- Coordinate product field requirements and category names with Abinet.
- Test listing, searching, filtering, and 404 routing, and make meaningful Git commits.

---

### 1.3 Abinet Tsegaye — Product Details & Management Developer

**Primary Responsibility:** Product creation, details, editing, and management interfaces.

| File | Responsibility |
|---|---|
| `src/pages/ProductDetailsPage.jsx` | Product details (`useParams`, `useEffect(..., [id])`), inline edit mode, stock toggle, delete trigger |
| `src/pages/AddProductPage.jsx` | Add product page (`/add`) |
| `src/components/ProductForm.jsx` | Reusable controlled form for both Add and Edit modes |
| `src/components/ConfirmDeleteModal.jsx` | Delete confirmation modal preventing accidental removal |
| `src/components/ErrorAlert.jsx` | Shared Bootstrap error feedback interface |
| `src/utils/validators.js` | Client-side form validation helpers |

**Additional Responsibilities:**
- Implement form validation and controlled inputs for creating and editing gadgets (including `specifications`).
- Coordinate `createProduct`, `updateProduct`, and `deleteProduct` API calls with Lemi.
- Coordinate product card-to-details interactions and `StockBadge` reuse with Duguma.
- Test creation, editing, deletion, stock toggling, and error alerts, and make meaningful Git commits.

---

### 1.4 Shared Responsibilities & Ownership Rules

**All three members participate in:**
- Testing, debugging, peer code reviews, and integration.
- Understanding the full architecture, CRUD operations, `useEffect` hooks, and `fetch()` logic.
- Preparing and rehearsing the Demo Day presentation. *(Lemi coordinates shared integration.)*

**Ownership Rules:**
1. Every file has a primary owner, but ownership does **not** mean exclusive access.
2. Teammates review diffs and suggest improvements via Pull Requests.
3. Shared interfaces (`productService.js` functions, `db.json` schema, shared props for `StockBadge`, `LoadingSpinner`, `ErrorAlert`, `ProductForm`) must be agreed upon before implementation.
4. Never overwrite or modify another member's owned files without communicating first.
5. Every developer must maintain a genuine, balanced Git commit history.

---

## 2. Development Roadmap (7 Phases)

No calendar deadlines are invented; progression is gated by completion criteria.

| Phase | Main Activity | Responsible Members | Dependencies | Expected Deliverables | Completion Criteria |
|---|---|---|---|---|---|
| **1** | **Project organization and architecture** | Lemi (Initial draft), Duguma & Abinet (Collaborative review & sign-off) | Official capstone brief | Reviewed `README.md`, `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT.md` | All 3 members review, discuss, and finalize schema, file ownership, and shared interfaces |
| **2** | **React and Vite initialization** | Lemi (Implements `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `db.json`, `.env.example`, `.gitignore`), Duguma & Abinet (Local clone & run check) | Phase 1 | Vite + React app, `package.json`, `db.json` (6+ items, string IDs), `.gitignore`, `.env.example` | All 3 teammates run Vite + `json-server` locally without errors |
| **3** | **Shared foundation and API setup** | Lemi (Implements `productService.js`, `App.jsx` routing, `MainLayout.jsx`, `Navbar.jsx`, `Footer.jsx`, `custom.css`, `formatters.js`), Duguma (`StockBadge`, `LoadingSpinner`), Abinet (`ErrorAlert`, `validators`) | Phase 2 | Working SPA routing shell and verified `productService.js` CRUD functions | Navigating `/`, `/add`, `/item/1`, `*` works with `<Link>`; service layer ready |
| **4** | **Individual feature development** | Duguma (`HomePage`, `ProductCard`, `SearchFilterBar`, `NotFoundPage`), Abinet (`ProductDetailsPage`, `AddProductPage`, `ProductForm`, `ConfirmDeleteModal`), Lemi (Refines `productService.js` error handling, `custom.css` styling, `formatters.js` helpers & reviews PRs) | Phase 3 | Independent feature branches implementing all 5 required capabilities | Every CRUD, search, filter, and validation feature works against `json-server` |
| **5** | **Application integration** | Lemi (Connects all pages/routes, debugs integration issues without rewriting teammates' features), Duguma & Abinet (Resolve prop/UI adjustments in their modules) | Phase 4 | Merged `main` branch with unified styling and connected routes | Cross-page updates (add/edit/toggle/delete -> home list) sync cleanly |
| **6** | **Testing and bug fixing** | All three members (Active joint debugging, manual QA, and `fix/*` PRs) | Phase 5 | Verified manual QA checklist and `fix/*` PRs | All checklist items pass with zero console errors and clean `npm run build` |
| **7** | **Demo preparation** | All three members (Lemi leads code walkthrough; Duguma & Abinet lead live app demo) | Phase 6 | Polished `README.md`, clean starter `db.json`, rehearsed 5-min demo | Every member can run the demo and explain their own code plus `fetch()`/`useEffect` |

---

## 3. GitHub Collaboration Workflow

We use a practical, lightweight **Feature-Branch + Pull Request** workflow:

- **`main`:** Always stable, reviewed, and runnable. Direct unreviewed pushes to `main` are not allowed after initial setup.
- **Feature / Fix Branches:** Created off the latest `main` for each task:
  - `feature/product-api`
  - `feature/product-listing`
  - `feature/product-details`
  - `feature/product-form`
  - `fix/search-filter`

### Conventional Commits

Every commit message starts with a standard prefix:

| Prefix | Usage | Example |
|---|---|---|
| `feat:` | New feature or component | `feat: add live search and category filtering on HomePage` |
| `fix:` | Bug fix | `fix: handle 404 product id cleanly on ProductDetailsPage` |
| `docs:` | Documentation updates | `docs: update API contract in ARCHITECTURE.md` |
| `refactor:` | Code cleanup without behavior change | `refactor: reuse ProductForm for inline edit mode` |
| `style:` | Bootstrap layout or CSS adjustments | `style: align product card footer badges` |
| `test:` | Manual QA notes or verification updates | `test: verify CRUD persistence in db.json` |
| `chore:` | Setup, dependencies, config | `chore: initialize Vite React app and json-server script` |

### Pull Request Workflow (10 Steps)

1. Receive an assigned task (tracked in GitHub Issues).
2. Pull latest `main` and create a feature branch (`git checkout -b feature/your-task`).
3. Implement the assigned feature within your owned files.
4. Test locally with both Vite and `json-server` running (no console errors).
5. Commit changes using Conventional Commits.
6. Push the branch (`git push -u origin feature/your-task`).
7. Create a Pull Request targeting `main` (summarize changes and link Issue).
8. Request code review from at least one teammate (including Lemi for integration alignment).
9. Resolve any review feedback on the same branch.
10. Merge into `main` after approval and delete the merged branch.

### Avoiding Merge Conflicts & Using GitHub Issues

- **Prevent Conflicts:** Pull `main` before starting work and again before opening a PR; communicate before editing shared files (`App.jsx`, `productService.js`, `db.json`).
- **GitHub Issues & Board:** Track tasks with simple labels (`feature`, `bug`, `setup`, `documentation`, `integration`) across a 4-column board: **To Do → In Progress → In Review → Done**.

---

## 4. Development Setup Guide (Future Procedure — Not Yet Executed)

> **Note:** Do not execute these steps during the planning phase. Follow them starting in **Phase 2**.

### 4.1 Prerequisites (All Developers)

1. **Node.js (LTS v18+) & npm:** Check with `node -v` and `npm -v`.
2. **Git:** Check with `git --version`, and configure identity:
   ```bash
   git config --global user.name "Your Full Name"
   git config --global user.email "your-email@example.com"
   ```
3. **Code Editor:** VS Code (or preferred editor) and a browser with DevTools.

### 4.2 One-Time Project Initialization (Performed by Lemi in Phase 2)

1. Clone the repository and enter the directory:
   ```bash
   git clone https://github.com/lemi-fayera/AEC_Tech_and_Gadget-Store.git
   cd AEC_Tech_and_Gadget-Store
   ```
2. Initialize React + Vite (JavaScript) without overwriting existing `README.md` or `docs/`:
   ```bash
   npm create vite@latest . -- --template react
   npm install
   ```
3. Install React Router DOM and Bootstrap:
   ```bash
   npm install react-router-dom bootstrap
   ```
   Import Bootstrap in `src/main.jsx` when creating the entry file:
   ```javascript
   import 'bootstrap/dist/css/bootstrap.min.css';
   import 'bootstrap/dist/js/bootstrap.bundle.min.js';
   ```
4. Install `json-server` as a dev dependency:
   ```bash
   npm install -D json-server
   ```
   Add `"server": "json-server db.json --port 5000"` to `package.json` `"scripts"` (in `json-server` v1+, file watching is automatic without `--watch`).
5. Create `db.json` in the project root with `"products": [...]` containing **at least 6 starter gadgets** using **string IDs** (`"1"`–`"6"`).
6. Create `.gitignore` containing `node_modules`, `dist`, `.env`, and `.env.local`.
7. Create `.env.example` (committed) and `.env` (gitignored) with:
   ```dotenv
   VITE_API_URL=http://localhost:5000
   ```
8. Push the Phase 2 initialization PR and merge into `main`.

### 4.3 Setup Required by Each Member (After Phase 2 Is Merged)

1. Clone the repository (`git clone https://github.com/lemi-fayera/AEC_Tech_and_Gadget-Store.git`) or `git pull origin main`.
2. Install packages:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Confirm `git status` does **not** track `.env` or `node_modules`.

### 4.4 Daily Development Workflow & Connection Verification

Open **two terminals** inside the project root:

- **Terminal 1 (Start `json-server` on Port 5000):**
  ```bash
  npm run server
  ```
- **Terminal 2 (Start React + Vite Frontend):**
  ```bash
  npm run dev
  ```
- **Verify Connection:** Open the Vite URL (usually `http://localhost:5173`), check Browser DevTools **Network** tab for `GET http://localhost:5000/products` returning `200 OK`, and verify zero Console errors.

---

## 5. Coding Guidelines

- **React:** Use functional components with hooks (`useState`, `useEffect`). Keep components small and single-purpose, use meaningful variable/function names, avoid redundant derived state, and specify exact `useEffect` dependencies (`[]` for initial list load, `[id]` for product details).
- **API:** Keep all `fetch()` + `async/await` calls centralized in `src/services/productService.js` reading `import.meta.env.VITE_API_URL`. Check `response.ok`, handle loading/error states cleanly, and avoid duplicated request logic.
- **UI:** Use Bootstrap grid and utility classes consistently, keep layouts responsive across mobile and desktop, reuse shared components (`ProductForm`, `StockBadge`, `LoadingSpinner`, `ErrorAlert`), and provide clear feedback for every user action.
- **Git:** Work on feature branches, write Conventional Commits, review PRs before merging, and never commit `.env` or `node_modules`.

---

## 6. Testing Checklist (Manual QA — No Automated Tests at This Stage)

- [ ] **Product retrieval:** `/` loads 6+ starter gadgets from `json-server` via `useEffect(..., [])`.
- [ ] **Product creation:** `/add` validates inputs, rejects invalid/empty fields, sends `POST /products`, and updates catalog.
- [ ] **Product details:** `/item/:id` loads matching product via `useParams()` + `useEffect(..., [id])` and handles non-existent IDs gracefully.
- [ ] **Product editing:** Inline edit mode on `/item/:id` pre-fills current data, saves via `PATCH /products/:id`, and updates specs/UI.
- [ ] **Stock toggling:** Toggle Stock button sends `PATCH /products/:id` (`inStock`) and updates badge immediately.
- [ ] **Product deletion:** `ConfirmDeleteModal` prevents accidental deletion; confirming sends `DELETE /products/:id` and navigates to `/`.
- [ ] **Search:** Typing in `SearchFilterBar` filters products live without page reload.
- [ ] **Category filtering:** Selecting a category narrows results accurately and combines cleanly with search.
- [ ] **Loading states:** `LoadingSpinner` displays while async requests are pending.
- [ ] **Error states:** `ErrorAlert` displays readable errors when `json-server` is offline or a request fails.
- [ ] **Empty states:** Empty catalog and zero-matching-search results show friendly messages (not blank screens).
- [ ] **All mandatory routes & 404:** `/`, `/item/:id`, `/add` navigate via `<Link>` without page refresh; unknown routes render `NotFoundPage` (`*`).
- [ ] **API/database synchronization:** Every create, edit, stock toggle, and delete persists immediately inside `db.json`.

---

## 7. Demo Day Plan (Maximum 5 Minutes)

All three teammates must be able to explain any `useEffect` or `fetch()` block if asked by an instructor.

| Time | Segment | Lead Presenter | Walkthrough Focus |
|---|---|---|---|
| **0:00 – 1:30** | Live Demo — Listing & Discovery | **Duguma Firomsa** | Show `/` product list, demonstrate live typing search, apply category filter, click `<Link>` to `/item/:id` |
| **1:30 – 3:00** | Live Demo — CRUD & `db.json` | **Abinet Tsegaye** | Add a new gadget on `/add`, edit specifications on `/item/:id`, toggle stock status, delete an item with confirmation, and show `db.json` updating live |
| **3:00 – 5:00** | Code Walkthrough | **Lemi Fayera** *(with Duguma & Abinet supporting Q&A)* | Walk through `productService.js` (`fetch`, `async/await`, `VITE_API_URL`), `HomePage` `useEffect(..., [])`, `ProductDetailsPage` `useEffect(..., [id])`, and UI data flow |
