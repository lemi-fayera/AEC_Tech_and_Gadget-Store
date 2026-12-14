# System Architecture — Tech & Gadget Store

> **Status:** Initial Architecture Proposal (Prepared by Team Leader — Pending Team Review & Approval)  
> **Organization:** ASTU Excellence Club — Development Division (Group 2)  
> **Course:** React.js Capstone Project  
> **Reviewers:** Lemi Fayera (Team Leader & Developer), Duguma Firomsa (Frontend Developer), Abinet Tsegaye (Frontend Developer)

---

## 1. Architectural Overview & Layered Separation

The **Tech & Gadget Store** uses a clean, component-based React frontend communicating over HTTP/JSON with a temporary `json-server` REST API on port `5000`. The design stays intentionally simple—avoiding Redux, TypeScript, Tailwind, or Axios—so all three developers can easily read, debug, and explain every part of the codebase.

Responsibilities are separated into nine distinct layers:

1. **Application Entry & Configuration (`index.html`, `src/main.jsx`, `vite.config.js`, `.env`):** Loads Bootstrap CSS/JS, wraps the app in `BrowserRouter`, and exposes `VITE_API_URL` via `import.meta.env`.
2. **Application Routing (`src/App.jsx`):** Maps the four mandatory routes (`/`, `/item/:id`, `/add`, `*`) to page components inside `MainLayout`.
3. **Shared Layouts (`src/layouts/MainLayout.jsx`):** Renders the persistent `Navbar`, main Bootstrap container with `<Outlet />`, and `Footer`.
4. **Pages (`src/pages/`):** Route-level components owning page state (`useState`), lifecycle data fetching (`useEffect`), error/loading states, and route navigation (`useNavigate`, `useParams`).
5. **Reusable Components (`src/components/`):** Focused UI building blocks (`ProductCard`, `SearchFilterBar`, `ProductForm`, `StockBadge`, `LoadingSpinner`, `ErrorAlert`, `ConfirmDeleteModal`) that receive data and callbacks through props and never call `fetch()` directly.
6. **API Services (`src/services/productService.js`):** Centralizes all `fetch()` and `async/await` calls (`GET`, `POST`, `PATCH`, `DELETE`) against `VITE_API_URL`.
7. **Utility Functions (`src/utils/`):** Pure helpers for price/spec formatting (`formatters.js`) and client-side form validation (`validators.js`).
8. **Styling & Assets (`src/styles/custom.css`, `src/assets/`):** Minimal custom CSS overrides complementing Bootstrap, plus optional fallback/placeholder assets.
9. **Local Backend Data (`db.json` + `json-server`):** Temporary local REST server on port `5000` persisting the gadget collection on disk.

---

## 2. System Architecture & Data Flow Diagram

```mermaid
flowchart LR
    User["User"] --> Pages["React Pages (HomePage, ProductDetailsPage, AddProductPage)"]
    Pages --> Components["Components (ProductCard, SearchFilterBar, ProductForm, StockBadge, ConfirmDeleteModal)"]
    Components -->|"User Events (Props Callbacks)"| Pages
    Pages -->|"Async Calls"| Service["Product Service (src/services/productService.js)"]
    Service -->|"fetch() + async/await"| Server["json-server (Port 5000)"]
    Server <-->|"Read and Persist"| DB["db.json"]
    Server -->|"JSON Response"| Service
    Service -->|"Parsed Data or Error"| Pages
    Pages -->|"Updated State Re-renders UI"| User
```

### How Data Returns to the Interface

1. **Trigger:** A user opens a page (mounting `useEffect`) or triggers an action inside a component (e.g., submitting `ProductForm`, clicking Toggle Stock, or confirming `ConfirmDeleteModal`).
2. **Request:** The page sets `loading = true` (or `submitting = true`), clears previous errors, and awaits a function from `src/services/productService.js`.
3. **Persistence:** `productService.js` sends a `fetch()` request to `${import.meta.env.VITE_API_URL}/products` (or `/products/:id`). `json-server` reads or updates `db.json` and returns HTTP status + JSON data.
4. **Response Handling:** `productService.js` checks `if (!response.ok)` and throws a readable `Error` if the request failed; otherwise it parses and returns the JSON payload.
5. **UI Update:** Inside `try / catch / finally`, the page updates React `useState` with the returned product(s) (or removes the deleted item / navigates via `useNavigate()`), sets `loading = false`, and React immediately re-renders the updated interface.

---

## 3. Agreed Folder Structure & File Responsibilities

The directory layout below is the project's agreed architectural baseline (subject to minor justified adjustments during implementation). **No application source files have been created yet.**

```text
AEC_Tech_and_Gadget-Store/
│
├── .env                         # Local VITE_API_URL (gitignored, never commit)
├── .env.example                 # [Lemi] Safe template showing VITE_API_URL=http://localhost:5000
├── .gitignore                   # [Lemi] Excludes node_modules/, .env, dist/
├── db.json                      # [Lemi] Local json-server database (6+ starter items, string IDs)
├── index.html                   # [Lemi] Vite HTML entry document
├── package.json                 # [Lemi] Dependencies (react, react-router-dom, bootstrap, json-server)
├── vite.config.js               # [Lemi] Vite build & dev configuration
├── README.md                    # [Lemi] High-level project overview & navigation hub
│
├── docs/
│   ├── ARCHITECTURE.md          # [Shared / Lemi Lead] System design, data model, API, routing, migration
│   └── DEVELOPMENT.md           # [Shared / Lemi Lead] Team ownership, workflow, roadmap, setup, QA, demo plan
│
└── src/
    ├── main.jsx                 # [Lemi] React root mount, Bootstrap CSS/JS imports, BrowserRouter
    ├── App.jsx                  # [Lemi] Route table (/, /item/:id, /add, *)
    │
    ├── assets/                  # [Shared] Optional fallback product image or club branding
    │
    ├── styles/
    │   └── custom.css           # [Lemi] Minimal custom CSS overrides complementing Bootstrap
    │
    ├── layouts/
    │   └── MainLayout.jsx       # [Lemi] Shared shell: Navbar, Bootstrap container + <Outlet />, Footer
    │
    ├── pages/
    │   ├── HomePage.jsx         # [Duguma] Product listing, live search, category/stock filters
    │   ├── ProductDetailsPage.jsx # [Abinet] Single gadget view, inline edit, stock toggle, delete
    │   ├── AddProductPage.jsx   # [Abinet] Create new gadget page
    │   └── NotFoundPage.jsx     # [Duguma] 404 fallback page for unmatched routes
    │
    ├── components/
    │   ├── Navbar.jsx           # [Lemi] Top navigation bar using React Router <Link> / <NavLink>
    │   ├── Footer.jsx           # [Lemi] ASTU Excellence Club Group 2 footer
    │   ├── ProductCard.jsx      # [Duguma] Bootstrap card showing gadget summary and link to details
    │   ├── SearchFilterBar.jsx  # [Duguma] Controlled live search input and category filter
    │   ├── ProductForm.jsx      # [Abinet] Shared controlled form for Add and Edit modes
    │   ├── StockBadge.jsx       # [Duguma] Reusable "In Stock" / "Out of Stock" badge
    │   ├── LoadingSpinner.jsx   # [Duguma] Consistent Bootstrap spinner for async API states
    │   ├── ErrorAlert.jsx       # [Abinet] Consistent Bootstrap error banner with optional retry
    │   └── ConfirmDeleteModal.jsx # [Abinet] Confirmation prompt preventing accidental deletion
    │
    ├── services/
    │   └── productService.js    # [Lemi] Centralized fetch() + async/await CRUD operations
    │
    └── utils/
        ├── formatters.js        # [Lemi] Price formatting, spec display helpers, category list
        └── validators.js        # [Abinet] Shared client-side form validation rules
```

*(For full file-by-file ownership tables and collaboration rules, see [DEVELOPMENT.md](DEVELOPMENT.md).)*

### Core Page & Component Responsibilities

- **Lemi Fayera (Team Leader & Active Developer — Foundation, Routing, API & Integration):** Implements `package.json`, `vite.config.js`, `index.html`, initial `db.json`, `.env.example`, `.gitignore`, `src/main.jsx`, `src/App.jsx`, `src/layouts/MainLayout.jsx`, `Navbar.jsx`, `Footer.jsx`, `src/services/productService.js` (`fetch` + `async/await` CRUD), `custom.css`, and `formatters.js`, and integrates Duguma's and Abinet's independently built features without rewriting their code.
- **Duguma Firomsa (Listing, Discovery, Loading & 404):** Independently implements `HomePage.jsx` (initial `useEffect(..., [])` fetch and filtering), `ProductCard.jsx`, `SearchFilterBar.jsx`, `StockBadge.jsx`, `LoadingSpinner.jsx`, and `NotFoundPage.jsx`.
- **Abinet Tsegaye (Details, Forms, Validation & Errors):** Independently implements `ProductDetailsPage.jsx` (`useParams()`, `useEffect(..., [id])`, inline edit, stock toggle, delete trigger), `AddProductPage.jsx`, reusable `ProductForm.jsx`, `ConfirmDeleteModal.jsx`, `ErrorAlert.jsx`, and `validators.js`.

---

## 4. Product Data Model

Every product stored in `db.json` under `"products"` follows a consistent schema using **string IDs** (`"1"`, `"2"`, etc.) so `json-server` record IDs match `useParams()` string parameters without type mismatches.

| Field | Type | Required? | Purpose & Validation Rules |
|---|---|---|---|
| `id` | `String` | **Required (Mandatory)** | Unique string identifier (e.g., `"1"`, `"2"`). On creation, assign or normalize string IDs consistently. |
| `name` | `String` | **Required** | Product title; trimmed non-empty string (2–100 characters). |
| `brand` | `String` | **Required** | Manufacturer name (e.g., `"Apple"`, `"Sony"`); trimmed non-empty string. |
| `category` | `String` | **Required** | Product category (e.g., `"Laptops"`, `"Smartphones"`, `"Audio"`, `"Accessories"`, `"Wearables"`); selected from shared category list. |
| `price` | `Number` | **Required** | Numeric price strictly greater than `0`; formatted for display via `formatters.js`. |
| `description` | `String` | **Required** | Short gadget summary (10–500 characters). |
| `specifications` | `Object` | **Required** | Key-value technical specifications (e.g., `{ "processor": "Apple M3", "ram": "16GB", "storage": "512GB SSD", "display": "13.6-inch" }`); at least one non-empty specification entry recommended. |
| `image` | `String` | **Optional** | Valid `http(s)://` image URL; falls back to a default placeholder image if omitted or failed to load. |
| `inStock` | `Boolean` | **Required** | Availability flag (`true` = In Stock, `false` = Out of Stock); defaults to `true` when adding a new gadget. |

### Example Record (`db.json` Schema Preview)

```json
{
  "products": [
    {
      "id": "1",
      "name": "MacBook Air 13 M3",
      "brand": "Apple",
      "category": "Laptops",
      "price": 1099,
      "description": "Lightweight everyday laptop with Apple M3 chip and all-day battery.",
      "specifications": {
        "processor": "Apple M3",
        "memory": "16GB Unified",
        "storage": "512GB SSD",
        "display": "13.6-inch Liquid Retina"
      },
      "image": "https://via.placeholder.com/400x300?text=MacBook+Air+M3",
      "inStock": true
    }
  ]
}
```

> **Pending Team Decision (Specifications Form UX & Currency):**  
> Because `specifications` is stored as an `Object`, the team should confirm during Phase 1 whether `ProductForm.jsx` will edit **fixed common spec fields** (e.g., `processor`, `memory`, `storage`, `connectivity` / `other`) or **dynamic key-value rows**, and confirm whether prices display in **USD (`$`)** or **ETB**.

---

## 5. API Design & Service Layer

### Environment Configuration

- `.env` stores `VITE_API_URL=http://localhost:5000` (ignored by Git via `.gitignore`).
- `.env.example` provides the template for teammates.
- `src/services/productService.js` reads `const API_URL = import.meta.env.VITE_API_URL;`—never hardcode `localhost:5000` inside components.

### REST Endpoints (`json-server` on Port 5000)

| Method | Endpoint | Service Function | Request Body | Response & UI Behavior |
|---|---|---|---|---|
| `GET` | `/products` | `getAllProducts()` | — | `200 OK` + array of products → populates `HomePage` state |
| `GET` | `/products/:id` | `getProductById(id)` | — | `200 OK` + single product (or `404` handled cleanly) → populates `ProductDetailsPage` |
| `POST` | `/products` | `createProduct(productData)` | JSON product object (`Content-Type: application/json`) | `201 Created` + created object → navigates back to `/` (or `/item/:id`) |
| `PATCH` | `/products/:id` | `updateProduct(id, updates)` | JSON partial/edited fields (specs, price, or `{ inStock: !current }`) | `200 OK` + updated object → updates `ProductDetailsPage` state immediately |
| `DELETE` | `/products/:id` | `deleteProduct(id)` | — | `200 OK` → removes record from `db.json` and redirects to `/` |

### Error & Loading Rules

- Every `productService.js` function uses `fetch()` with `async/await` and checks `if (!response.ok)` to throw a meaningful `Error` (since `fetch()` does not reject on HTTP `404`/`500`).
- Pages manage `loading` and `error` states inside `try / catch / finally` and render `LoadingSpinner` or `ErrorAlert` consistently.
- Using `PATCH` instead of `PUT` allows both single-field stock toggling (`{ inStock: !product.inStock }`) and full specification edits without overwriting unrelated fields.

---

## 6. Routing & CRUD Integration Design

All internal navigation uses `react-router-dom` `<Link>` / `<NavLink>` components (never `<a href>` tags) to prevent full-page browser reloads.

| Route | Component | Data Fetching & Behavior |
|---|---|---|
| `/` | `HomePage` | Fetches all gadgets inside `useEffect(() => { ... }, [])` (empty dependency array); performs live client-side search & category/stock filtering |
| `/item/:id` | `ProductDetailsPage` | Reads `id` via `useParams()`; fetches single gadget inside `useEffect(() => { ... }, [id])`; hosts view, edit, stock toggle, and delete actions |
| `/add` | `AddProductPage` | Renders `ProductForm` in create mode; calls `createProduct()`, then navigates with `useNavigate()` |
| `*` | `NotFoundPage` | Displays friendly 404 message and `<Link to="/">` for unmatched URLs |

### Integrating Edit, Stock Toggle & Delete Without Extra Routes

To strictly adhere to the four mandatory routes without adding an extra `/edit/:id` page:

- **Edit Specifications:** Clicking **Edit Specifications** on `/item/:id` toggles local `isEditing` state from `false` to `true`, swapping the read-only spec view for the shared `ProductForm` pre-filled with the current product (including its `specifications` object). Saving dispatches `PATCH /products/:id`, updates local `product` state, and sets `isEditing` back to `false`.
- **Toggle Stock Status:** Clicking **Toggle Stock** on `/item/:id` dispatches `PATCH /products/:id` with `{ inStock: !product.inStock }` and updates `product` state immediately so `StockBadge` flips in real time.
- **Delete Product:** Clicking **Delete** on `/item/:id` opens `ConfirmDeleteModal` to prevent accidental removal; confirming dispatches `DELETE /products/:id` and navigates to `/`.

---

## 7. Future Node.js & Express Migration

`json-server` and `db.json` are temporary tools for the React capstone module. When the project continues into the **Node.js and Express** module with a real database (such as MongoDB or PostgreSQL):

1. **Why Centralized API Communication Matters:** Because every `fetch()` call and URL construction lives exclusively in `src/services/productService.js`, React pages and components have zero knowledge of `json-server`.
2. **Switching Backends:** Pointing `VITE_API_URL` in `.env` from `http://localhost:5000` to the Express API URL (e.g., `http://localhost:8000/api`) immediately connects the existing React frontend to the new backend.
3. **Minimal Adapter Adjustments:** Any backend-specific changes—such as mapping MongoDB `_id` to `id`, unwrapping `{ data: ... }` payloads, or adding authorization headers—can be handled cleanly inside `productService.js` without rewriting UI components.

---

## 8. Requirements vs. Proposed Decisions vs. Optional Recommendations

To support transparent review and team sign-off before implementation begins, every architectural choice is classified below:

### 8.1 Official Capstone Requirements (Non-Negotiable)

- Tech stack limited to **React, Vite, JavaScript, Bootstrap, React Router DOM, `json-server`, `db.json`, Fetch API (`fetch` + `async/await`), Git, and GitHub** (no Redux, TypeScript, Tailwind, Axios, Express, or MongoDB in this phase).
- Local `json-server` on **port `5000`** with `db.json` containing **at least 6 starter products** using **string IDs** (`"1"`, `"2"`, etc.).
- Environment variable `VITE_API_URL` in `.env` (gitignored) with `.env.example` committed.
- Full CRUD (`GET`, `POST`, `PATCH`/`PUT`, `DELETE`), initial `GET` in `useEffect(..., [])`, individual `GET` in `useEffect(..., [id])` with `useParams()`, loading & error states, and React Router `<Link>` navigation.
- Exact four routes: `/`, `/item/:id`, `/add`, and `*`.
- Five required capabilities: add gadgets, toggle stock status, edit specifications, delete products, and search/filter products.

### 8.2 Proposed Architectural Decisions (For Team Review & Approval)

| Topic | Team Leader Proposal | Reason | Needs Agreement On |
|---|---|---|---|
| **Service Layer Separation** | Centralize all `fetch()` calls in `src/services/productService.js` | Keeps components clean, avoids duplicated HTTP logic, simplifies Express migration | Function names & error behavior |
| **Editing Flow** | Inline/toggleable Edit Mode on `/item/:id` reusing `ProductForm.jsx` | Satisfies editing without adding an unrequested `/edit/:id` route | Confirm inline edit UX vs. modal |
| **Update Method** | Use `PATCH /products/:id` for both stock toggling and edits | Prevents overwriting unrelated fields during partial updates | Confirm `PATCH` over `PUT` |
| **Specifications Schema** | Store `specifications` as an `Object` (e.g., `processor`, `memory`, `storage`, `display`) | Matches structured technical spec requirements | Fixed spec inputs vs. dynamic key-value rows |
| **Price Currency** | Numeric `price` in `db.json`, formatted via `formatters.js` | Keeps sorting/math clean and formatting consistent | Display currency (`USD $` vs. `ETB`) |

### 8.3 Optional Improvements (Non-Mandatory)

- **Stock-Status Filter:** Add an `All / In Stock / Out of Stock` filter alongside category filtering in `SearchFilterBar.jsx`.
- **Quick Stock Toggle on Cards:** Optionally expose a quick-toggle button on `ProductCard.jsx` in addition to the main control on `/item/:id`.
- **Fallback Image Handling:** Use an `onError` fallback image URL so broken external gadget image links still render cleanly.

---

## 9. Team Architecture Review & Sign-Off Process

1. **Leader Review:** Lemi reviews this initial draft for alignment with the ASTU Excellence Club brief.
2. **Team Walkthrough:** Lemi shares `docs/ARCHITECTURE.md` and `docs/DEVELOPMENT.md` with **Duguma Firomsa** and **Abinet Tsegaye**.
3. **Interface Agreement:** The team confirms shared component props (`StockBadge`, `LoadingSpinner`, `ErrorAlert`, `ProductForm`), `db.json` fields, and `productService.js` signatures.
4. **Finalization:** Any adjustments agreed upon by the team are updated in this document before Phase 2 initialization begins.
