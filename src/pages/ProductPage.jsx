// src/pages/ProductPage.jsx
import { useParams } from "react-router-dom";
import ProductDetailsModal from "../components/ProductDetailsModal"; // ✅ fixed import
import products from "../data/products.json";

function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <p>The product you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <ProductDetailsModal product={product} onClose={() => {}} /> {/* ✅ modal used as standalone */}
    </div>
  );
}

export default ProductPage;
