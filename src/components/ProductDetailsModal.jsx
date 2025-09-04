import { useState } from "react";
import DetailCard from "./DetailCard";

function ProductDetails({ product }) {
  const [imageError, setImageError] = useState(false);
  const fallbackImage =
    product.imageFallback ||
    "https://via.placeholder.com/800x600?text=Product+Image";

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-3xl font-bold mb-4">{product.name}</h2>

      <img
        src={imageError ? fallbackImage : product.image}
        alt={product.name}
        className="w-full h-64 object-cover rounded-md mb-6"
        onError={() => setImageError(true)}
        loading="lazy"
      />

      <DetailCard title="Description" content={product.description} />
      <DetailCard title="Features" content={product.features} />
      <DetailCard title="Nutrition" content={product.nutrition} />
      <DetailCard title="Traceability" content={product.traceability} />
      <DetailCard title="Reviews" content={product.reviews} />
    </div>
  );
}

export default ProductDetails;
