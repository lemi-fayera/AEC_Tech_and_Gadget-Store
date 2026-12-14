import { Link, Route, Routes, useParams } from 'react-router-dom';

function StarterView({ title, subtitle }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="h4 mb-2">{title}</h2>
        <p className="text-muted mb-3">{subtitle}</p>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/" className="btn btn-outline-primary btn-sm">
            Product Listing (/)
          </Link>
          <Link to="/item/1" className="btn btn-outline-secondary btn-sm">
            Sample Details (/item/1)
          </Link>
          <Link to="/add" className="btn btn-primary btn-sm">
            Add Product (/add)
          </Link>
        </div>
      </div>
    </div>
  );
}

function SampleDetailsRoute() {
  const { id } = useParams();
  return (
    <StarterView
      title={`Product Details Route (/item/${id})`}
      subtitle="Routing placeholder ready for ProductDetailsPage.jsx (Abinet)."
    />
  );
}

function App() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand fw-semibold" to="/">
            Tech &amp; Gadget Store
          </Link>
          <div className="navbar-nav ms-auto flex-row gap-3">
            <Link className="nav-link" to="/">
              Catalog
            </Link>
            <Link className="nav-link" to="/add">
              Add Gadget
            </Link>
          </div>
        </div>
      </nav>

      <main className="container py-4 flex-grow-1">
        <Routes>
          <Route
            path="/"
            element={
              <StarterView
                title="Tech & Gadget Store — Initialization Ready"
                subtitle="Routing foundation is active. Replace these starter placeholders as MainLayout, productService, and feature pages are built."
              />
            }
          />
          <Route path="/item/:id" element={<SampleDetailsRoute />} />
          <Route
            path="/add"
            element={
              <StarterView
                title="Add Product Route (/add)"
                subtitle="Routing placeholder ready for AddProductPage.jsx (Abinet)."
              />
            }
          />
          <Route
            path="*"
            element={
              <StarterView
                title="404 — Page Not Found"
                subtitle="Unknown route caught by '*' fallback. Ready for NotFoundPage.jsx (Duguma)."
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
