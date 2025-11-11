import React from "react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="p-6">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-80 object-contain bg-white rounded-xl p-4 relative z-0"
      />
      <h1 className="text-3xl font-bold mt-4">{product.title}</h1>
      <p className="text-xl text-purple-600 font-bold">Rs. {product.price}</p>
      <button
        type="button"
        onClick={() => addToCart(product)}
        className="relative z-10 mt-4 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition cursor-pointer"
      >
        Add to cart
      </button>
    </div>
  );
};

export default ProductDetails;
