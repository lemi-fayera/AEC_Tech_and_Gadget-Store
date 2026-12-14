# Tech & Gadget Store

> **Organization:** ASTU Excellence Club — Development Division (Group 2)  
> **Course:** React.js Capstone Project  
> **Project Status:** Project Initialization Complete — Ready for Shared Foundation & API Setup (`productService.js`, `MainLayout`, `Navbar`, `Footer`)  
> **Repository:** [https://github.com/lemi-fayera/AEC_Tech_and_Gadget-Store.git](https://github.com/lemi-fayera/AEC_Tech_and_Gadget-Store.git)

### Supporting Documentation

- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** — System architecture, Mermaid data-flow diagram, folder responsibilities, product data model, API contract, routing integration, and future Node.js/Express migration.
- **[docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)** — Team ownership rules, 7-phase roadmap, GitHub workflow, future setup guide, coding guidelines, manual testing checklist, and 5-minute Demo Day plan.

---

## 1. Project Overview & Objectives

**Tech & Gadget Store** is a React.js inventory and product catalog management application built for the ASTU Excellence Club React.js Capstone Project. It provides a clean, responsive interface for managing technology gadgets—without unnecessary commercial e-commerce complexity such as user authentication, carts, or checkout.

**Objectives:**
- Deliver all mandatory CRUD, search, filtering, and routing features using beginner-friendly, maintainable React code.
- Separate UI rendering, page lifecycle hooks (`useEffect`), and centralized `fetch()` API communication.
- Support smooth three-developer GitHub collaboration and prepare the frontend for seamless migration to a custom Node.js + Express backend.

---

## 2. Core Features

1. **Add New Gadgets:** Create products via a validated form (`/add`) persisted in `db.json`.
2. **Toggle Product Stock Status:** Switch availability between `In Stock` and `Out of Stock` (`PATCH /products/:id`).
3. **Edit Product Specifications:** Update gadget details and technical specifications inline on `/item/:id`.
4. **Delete Products:** Remove products safely using a confirmation modal (`DELETE /products/:id`).
5. **Search & Filter Products:** Live typing search and category/stock filtering on `/`, plus consistent loading, error, and empty states.

---

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| **React** | Component-based frontend UI |
| **Vite** | Development server, build tool, and `VITE_*` env support |
| **JavaScript** | Application logic (`async/await`, ES6 modules) |
| **Bootstrap** | Responsive grid and UI components |
| **React Router DOM** | Client-side routing (`useParams`, `Link`, `useNavigate`) |
| **json-server** | Temporary local REST API on port `5000` |
| **db.json** | Local JSON database (6+ starter products with string IDs) |
| **Fetch API** | Native `fetch()` + `async/await` HTTP requests |
| **Git & GitHub** | Version control, feature branches, and pull requests |

---

## 4. Team Members, Responsibilities & File Ownership

| Name | Position | Primary Focus |
|---|---|---|
| **Lemi Fayera** | Team Leader & Active Developer | Project initialization (`db.json`, `.env.example`, `.gitignore`, Vite config), `productService.js`, routing (`App.jsx`, `MainLayout`), `Navbar`, `Footer`, `custom.css`, `formatters.js`, integration, debugging & PR reviews |
| **Duguma Firomsa** | Frontend Developer | Product listing (`/`), `ProductCard`, live search & category filtering, `StockBadge`, `LoadingSpinner`, 404 |
| **Abinet Tsegaye** | Frontend Developer | Product details (`/item/:id`), `AddProductPage` (`/add`), reusable `ProductForm`, editing, stock toggle, delete modal, `ErrorAlert`, validation |

### Primary File Ownership

- **Lemi Fayera:** `package.json`, `vite.config.js`, `index.html`, `db.json`, `.env.example`, `.gitignore`, `src/main.jsx`, `src/App.jsx`, `src/layouts/MainLayout.jsx`, `src/services/productService.js`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/styles/custom.css`, `src/utils/formatters.js`, `README.md`
- **Duguma Firomsa:** `src/pages/HomePage.jsx`, `src/components/ProductCard.jsx`, `src/components/SearchFilterBar.jsx`, `src/components/StockBadge.jsx`, `src/components/LoadingSpinner.jsx`, `src/pages/NotFoundPage.jsx`
- **Abinet Tsegaye:** `src/pages/ProductDetailsPage.jsx`, `src/pages/AddProductPage.jsx`, `src/components/ProductForm.jsx`, `src/components/ConfirmDeleteModal.jsx`, `src/components/ErrorAlert.jsx`, `src/utils/validators.js`

*(All three members implement their assigned code independently, make genuine Git commits, and share testing and code reviews. Lemi integrates features without rewriting teammates' code. See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).)*

---

## 5. Architecture & Proposed Directory Structure

The application follows a layered React flow: **User → React Pages → Components → `productService.js` (`fetch` + `VITE_API_URL`) → `json-server` (port `5000`) → `db.json`**. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full Mermaid diagram, data model, and future Node.js/Express migration plan.

```text
AEC_Tech_and_Gadget-Store/
├── .env                         # Local VITE_API_URL (gitignored)
├── .env.example                 # [Lemi] Template: VITE_API_URL=http://localhost:5000
├── .gitignore                   # [Lemi] Excludes node_modules/, .env, dist/
├── db.json                      # [Lemi] 6+ starter gadgets with string IDs (Phase 2)
├── index.html                   # [Lemi]
├── package.json                 # [Lemi]
├── vite.config.js               # [Lemi]
├── README.md                    # [Lemi]
├── docs/
│   ├── ARCHITECTURE.md          # [Shared / Lemi Lead]
│   └── DEVELOPMENT.md           # [Shared / Lemi Lead]
└── src/
    ├── main.jsx                 # [Lemi]
    ├── App.jsx                  # [Lemi]
    ├── assets/                  # [Shared]
    ├── styles/custom.css        # [Lemi]
    ├── layouts/MainLayout.jsx   # [Lemi]
    ├── pages/
    │   ├── HomePage.jsx         # [Duguma]
    │   ├── ProductDetailsPage.jsx # [Abinet]
    │   ├── AddProductPage.jsx   # [Abinet]
    │   └── NotFoundPage.jsx     # [Duguma]
    ├── components/
    │   ├── Navbar.jsx           # [Lemi]
    │   ├── Footer.jsx           # [Lemi]
    │   ├── ProductCard.jsx      # [Duguma]
    │   ├── SearchFilterBar.jsx  # [Duguma]
    │   ├── ProductForm.jsx      # [Abinet]
    │   ├── StockBadge.jsx       # [Duguma]
    │   ├── LoadingSpinner.jsx   # [Duguma]
    │   ├── ErrorAlert.jsx       # [Abinet]
    │   └── ConfirmDeleteModal.jsx # [Abinet]
    ├── services/productService.js # [Lemi]
    └── utils/
        ├── formatters.js        # [Lemi]
        └── validators.js        # [Abinet]
```

---

## 6. API Endpoints & Application Routes

### REST API (`VITE_API_URL=http://localhost:5000`)

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/products` | Retrieve all products (`useEffect(..., [])` on `/`) |
| `GET` | `/products/:id` | Retrieve one product (`useParams()` + `useEffect(..., [id])` on `/item/:id`) |
| `POST` | `/products` | Create a new gadget (`/add`) |
| `PATCH` | `/products/:id` | Edit specifications or toggle `inStock` on `/item/:id` |
| `DELETE` | `/products/:id` | Delete a product after confirmation on `/item/:id` |

### Application Routes (`react-router-dom`)

| Route | Page | Purpose |
|---|---|---|
| `/` | `HomePage` | Product listing, live search, and category/stock filtering |
| `/item/:id` | `ProductDetailsPage` | Product details, inline edit mode, stock toggle, and delete |
| `/add` | `AddProductPage` | Add new product form |
| `*` | `NotFoundPage` | 404 Not Found page |

---

## 7. Quick Setup & GitHub Workflow Overview

*(Planning phase only — setup commands will be executed starting in Phase 2. Full instructions live in [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).)*

1. **Setup (after Phase 2 init):** Clone repository, run `npm install`, copy `.env.example` to `.env` (`VITE_API_URL=http://localhost:5000`).
2. **Daily Run (two terminals):** Run `npm run server` (`json-server db.json --port 5000`) and `npm run dev` (Vite frontend).
3. **GitHub Workflow:** Branch off `main` (`feature/...` or `fix/...`), commit with Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `style:`, `test:`, `chore:`), and open a Pull Request for teammate review before merging to `main`. Never commit `.env` or `node_modules`.

---

## 8. Development Roadmap & Status

| Phase | Activity | Status |
|---|---|---|
| **1** | Project organization and architecture | **Done** |
| **2** | React and Vite initialization (Lemi initializes config, `db.json`, `.env.example`, `.gitignore`) | **Done** |
| **3** | Shared foundation and API setup (Lemi implements `productService.js`, routing, layout, `Navbar`, `Footer`, `formatters.js`; Duguma & Abinet build shared UI/validators) | **In Progress (Next)** |
| **4** | Individual feature development (Duguma & Abinet build feature branches; Lemi refines `custom.css`/API handling & reviews PRs) | Pending |
| **5** | Application integration (Lemi integrates modules without rewriting teammates' code) | Pending |
| **6** | Testing and bug fixing (Joint QA & debugging across all 3 members) | Pending |
| **7** | Demo preparation (5-minute capstone presentation) | Pending |

**Next Step:** Lemi shares the initial architecture proposal in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) with Duguma Firomsa and Abinet Tsegaye to review proposed decisions, finalize shared interfaces, and approve Phase 1 before Phase 2 initialization begins.
