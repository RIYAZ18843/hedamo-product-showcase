import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductPreview({ product }) {
  const [imageError, setImageError] = useState(false);
  const fallbackImage =
    product.imageFallback ||
    "https://via.placeholder.com/400x300?text=Product+Image";

  const navigate = useNavigate();

  return (
    <div
      className="bg-white rounded-lg shadow-md p-4 transform transition duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <img
        src={imageError ? fallbackImage : product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md mb-4"
        onError={() => setImageError(true)}
        loading="lazy"
      />
      <h2 className="text-xl font-semibold">{product.name}</h2>
      <p className="text-gray-600">{product.description}</p>
      <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
        Know More
      </button>
    </div>
  );
}

export default ProductPreview;
