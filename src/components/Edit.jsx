import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductContext } from "../utils/context";
import { nanoid } from "nanoid";
import { toast } from "react-toastify";

const Edit = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { product, setProduct } = useContext(ProductContext);

  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    image: "",
    price: "",
    category: "",
  });

  const [foundProduct, setFoundProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load product data on mount
  useEffect(() => {
    // Guard clause - if product is not loaded yet, skip
    if (!product || !Array.isArray(product)) {
      setLoading(false);
      return;
    }

    const loadProduct = async () => {
      setLoading(true);

      // First check in custom products
      const existingProduct = product.find((p) => p.id == id);
      if (existingProduct) {
        setFoundProduct(existingProduct);
        setFormData({
          title: existingProduct.title || "",
          desc: existingProduct.desc || "",
          image: existingProduct.image || "",
          price: existingProduct.price || "",
          category: existingProduct.category || "",
        });
        setLoading(false);
        return;
      }

      // If not found, try to fetch from fake store API
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (response.ok) {
          const data = await response.json();
          setFoundProduct(data);
          setFormData({
            title: data.title || "",
            desc: data.description || "",
            image: data.image || "",
            price: data.price || "",
            category: data.category || "",
          });
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [product, id]);

  const ChangeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const EditProductHandle = (e) => {
    e.preventDefault();

    // Validation
    if (
      formData.title.trim().length < 5 ||
      formData.image.trim().length < 5 ||
      formData.category.trim().length < 5 ||
      formData.price.trim().length < 1 ||
      formData.desc.trim().length < 5
    ) {
      toast.error("Each field must have at least 4 characters");
      return;
    }

    // Check if product exists in custom products
    if (product && Array.isArray(product)) {
      const existsInCustom = product.find((p) => p.id == id);

      if (existsInCustom) {
        // Update existing custom product
        const updatedProduct = product.map((p) =>
          p.id === id
            ? {
                ...p,
                title: formData.title,
                image: formData.image,
                category: formData.category,
                price: formData.price,
                desc: formData.desc,
              }
            : p,
        );
        setProduct(updatedProduct);
        toast.info("Product updated successfully! ✏️", {
          className: "bg-blue-500",
          progressClassName: "bg-blue-700",
        });
      } else {
        // Convert API product to custom product (add to custom list)
        const newCustomProduct = {
          id: nanoid(),
          title: formData.title,
          image: formData.image,
          category: formData.category,
          price: formData.price,
          desc: formData.desc,
        };
        setProduct([...product, newCustomProduct]);
        toast.info("Product saved successfully! 💾", {
          className: "bg-blue-500",
          progressClassName: "bg-blue-700",
        });
      }
    }

    navigate("/");
  };

  return loading ? (
    <div className="w-full h-full flex justify-center items-center">
      <p className="text-6xl">Loading...</p>
    </div>
  ) : (
    <form
      onSubmit={EditProductHandle}
      className="p-[5%] w-screen h-screen flex flex-col items-center"
    >
      <h1 className="text-3xl w-1/2 mb-5">Edit Product</h1>
      <input
        type="url"
        value={formData.image}
        placeholder="Image Link"
        className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
        onChange={ChangeHandler}
        name="image"
      />
      <input
        type="text"
        value={formData.title}
        placeholder="Title"
        className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
        onChange={ChangeHandler}
        name="title"
      />
      <div className="w-1/2 flex justify-between">
        <input
          type="text"
          value={formData.category}
          placeholder="Category"
          className="text-1xl bg-zinc-100 rounded p-3 w-[50%] mb-3"
          onChange={ChangeHandler}
          name="category"
        />
        <input
          type="number"
          value={formData.price}
          placeholder="Price"
          className="text-1xl bg-zinc-100 rounded p-3 w-[48%] mb-3"
          onChange={ChangeHandler}
          name="price"
        />
      </div>
      <textarea
        placeholder="Enter product description here.."
        value={formData.desc}
        onChange={ChangeHandler}
        name="desc"
        className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
        rows="10"
      ></textarea>

      <div className="w-1/2">
        <button
          type="submit"
          className="py-3 px-5 border border-blue-200 text-blue-300 rounded"
        >
          Update Product
        </button>
      </div>
    </form>
  );
};

export default Edit;
