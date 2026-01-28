import React, { useContext, useState } from "react";
import { ProductContext } from "../utils/context";
import { nanoid } from "nanoid";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Create = () => {
  const navigate = useNavigate();
  const { product, setProduct } = useContext(ProductContext);
  const [title, settitle] = useState("");
  const [image, setimage] = useState("");
  const [category, setcategory] = useState("");
  const [price, setprice] = useState("");
  const [desc, setdesc] = useState("");

  const AddProductHandle = (e) => {
    e.preventDefault();

    if (
      title.trim().length < 5 ||
      image.trim().length < 5 ||
      category.trim().length < 5 ||
      price.trim().length < 1 ||
      desc.trim().length < 5
    ) {
      toast.error("Each field must have at least 4 characters");
      return;
    }

    const products = {
      id: nanoid(),
      title,
      image,
      category,
      price,
      desc,
    };
    const currentProducts = product && Array.isArray(product) ? product : [];
    setProduct([...currentProducts, products]);
    toast.success("Product added successfully! ✨", {
      className: "bg-green-500",
      progressClassName: "bg-green-700",
    });
    navigate("/");
  };

  return (
    <form
      onSubmit={AddProductHandle}
      className="p-[5%] w-screen h-screen flex flex-col items-center"
    >
      <h1 className="text-3xl w-1/2 mb-5">Add New Product</h1>
      <input
        type="url"
        value={image}
        placeholder="Image Link"
        className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
        onChange={(e) => setimage(e.target.value)}
      />
      <input
        type="text"
        value={title}
        placeholder="Title"
        className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
        onChange={(e) => settitle(e.target.value)}
      />
      <div className="w-1/2 flex justify-between">
        <input
          type="text"
          value={category}
          placeholder="Category"
          className="text-1xl bg-zinc-100 rounded p-3 w-[50%] mb-3"
          onChange={(e) => setcategory(e.target.value)}
        />
        <input
          type="number"
          value={price}
          placeholder="Price"
          className="text-1xl bg-zinc-100 rounded p-3 w-[48%] mb-3"
          onChange={(e) => setprice(e.target.value)}
        />
      </div>
      <textarea
        placeholder="Enter product description here.."
        value={desc}
        onChange={(e) => setdesc(e.target.value)}
        className="text-1xl bg-zinc-100 rounded p-3 w-1/2 mb-3"
        rows="10"
      ></textarea>

      <div className="w-1/2">
        <button
          className=" py-3 px-5 border  border-blue-200 text-blue-300 rounded "
          href="/create"
        >
          Add New Product
        </button>
      </div>
    </form>
  );
};

export default Create;
