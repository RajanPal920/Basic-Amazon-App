import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loading from "./Loading";
import { ProductContext } from "../utils/context";
import { toast } from "react-toastify";

const Details = () => {
  const navigate = useNavigate();
  const { product, setProduct } = useContext(ProductContext);

  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);

      // First, check in custom products
      if (product && product.length > 0) {
        const foundProduct = product.find((p) => p.id == id);
        if (foundProduct) {
          setProducts(foundProduct);
          setLoading(false);
          return;
        }
      }

      // If not found in custom products, fetch from fake store API
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        } else {
          setProducts(null);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        setProducts(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [product, id]);

  const ProductDeleteHandler = (id) => {
    // Only allow deletion of custom products
    if (product && Array.isArray(product)) {
      const existsInCustom = product.find((p) => p.id == id);

      if (existsInCustom) {
        const FilterProducts = product.filter((p) => p.id !== id);
        setProduct(FilterProducts);
        toast.warning("Product deleted successfully! 🗑️", {
          className: "bg-red-500",
          progressClassName: "bg-red-700",
        });
        navigate("/");
      } else {
        toast.error("Can only delete custom products!");
      }
    }
  };

  return loading ? (
    <Loading />
  ) : products ? (
    <div className="w-[70%] h-full m-auto p-[10%] flex justify-between items-center">
      <img
        className="w-[40%] h-[95%] object-cover rounded"
        src={products.image}
        alt={products.title}
      />

      <div className="content w-[50%]">
        <h1 className="text-5xl">{products.title}</h1>
        <h3 className="text-zinc-400 mt-2">{products.category}</h3>
        <h2 className="text-red-400 mt-1">${products.price}</h2>
        <p className="mb-5">{products.description}</p>

        <Link
          to={`/edit/${products.id}`}
          className="mt-5 mr-3 py-3 px-5 border border-blue-200 text-blue-300 rounded"
        >
          Edit
        </Link>
        {product &&
          Array.isArray(product) &&
          product.find((p) => p.id == products.id) && (
            <button
              onClick={() => ProductDeleteHandler(products.id)}
              className="py-3 px-5 border border-red-200 text-red-300 rounded"
            >
              Delete
            </button>
          )}
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Details;
