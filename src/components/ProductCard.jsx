import { useState } from "react";

export default function ProductCard({ product, onClick }) {
  const [imgSrc, setImgSrc] = useState(
    product.image || product.imageFallback || product.dummyImage
  );

  const handleError = () => {
    if (imgSrc === product.image && product.imageFallback) {
      setImgSrc(product.imageFallback);
    } else if (imgSrc === product.imageFallback && product.dummyImage) {
      setImgSrc(product.dummyImage);
    }
  };

  return (
    <div
      className="max-w-xs rounded-2xl shadow-md p-4 bg-white hover:shadow-lg transition cursor-pointer"
      onClick={onClick}
    >
      <img
        src={imgSrc}
        alt={product.name}
        onError={handleError}
        className="w-full h-48 object-cover rounded-xl"
      />
      <h2 className="mt-3 text-lg font-semibold">{product.name}</h2>
      <p className="text-sm text-gray-600">{product.description}</p>
      <div className="mt-2 text-xs text-gray-500">{product.category}</div>
    </div>
  );
}
