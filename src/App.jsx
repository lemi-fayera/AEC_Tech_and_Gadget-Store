import { Link, Route, Routes, useParams } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';

/*
 * Temporary route placeholders until Duguma and Abinet merge their pages:
 * - Replace "/" element with <HomePage /> (Duguma)
 * - Replace "/item/:id" element with <ProductDetailsPage /> (Abinet)
 * - Replace "/add" element with <AddProductPage /> (Abinet)
 * - Replace "*" element with <NotFoundPage /> (Duguma)
 */
function RoutePlaceholder({ title, description, owner }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <span className="badge text-bg-secondary mb-2">Pending Integration: {owner}</span>
        <h1 className="h4 mb-2">{title}</h1>
        <p className="text-muted mb-3">{description}</p>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/" className="btn btn-outline-primary btn-sm">
            Catalog (/)
          </Link>
          <Link to="/item/1" className="btn btn-outline-secondary btn-sm">
            Sample Item (/item/1)
          </Link>
          <Link to="/add" className="btn btn-primary btn-sm">
            Add Gadget (/add)
          </Link>
        </div>
      </div>
    </div>
  );
}

function ItemRoutePlaceholder() {
  const { id } = useParams();
  return (
    <RoutePlaceholder
      title={`Product Details Route (/item/${id})`}
      description="Route parameter captured via useParams(). Will render Abinet's ProductDetailsPage."
      owner="Abinet Tsegaye"
    />
  );
}

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <RoutePlaceholder
              title="Product Catalog (/)"
              description="MainLayout, Navbar, Footer, productService.js, and formatters.js are ready. Will render Duguma's HomePage."
              owner="Duguma Firomsa"
            />
          }
        />
        <Route path="/item/:id" element={<ItemRoutePlaceholder />} />
        <Route
          path="/add"
          element={
            <RoutePlaceholder
              title="Add New Gadget (/add)"
              description="Will render Abinet's AddProductPage with ProductForm."
              owner="Abinet Tsegaye"
            />
          }
        />
        <Route
          path="*"
          element={
            <RoutePlaceholder
              title="404 — Page Not Found (*)"
              description="Catch-all route active. Will render Duguma's NotFoundPage."
              owner="Duguma Firomsa"
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
