import { useContext } from "react";
import { ProductContext } from "../utils/context";
import { Link } from "react-router-dom";

const Nav = () => {
  const { product } = useContext(ProductContext);

  let distinct_category =
    product && Array.isArray(product)
      ? product.reduce((acc, cv) => [...acc, cv.category], [])
      : [];
  distinct_category = [...new Set(distinct_category)];

  const fakeStoreCategories = [
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
    "toy's",
  ];

  const allCategories = [
    ...new Set([...fakeStoreCategories, ...distinct_category]),
  ];

  const color = () => {
    return `rgba(${(Math.random() * 255).toFixed()} ,${(Math.random() * 255).toFixed()},${(Math.random() * 255).toFixed()},0.4)`;
  };

  return (
    <nav className="w-[15%] h-full bg-zinc-50 flex flex-col pt-5 items-center">
      <a
        className="py-3 px-5 border  border-blue-200 text-blue-300 rounded "
        href="/create"
      >
        Add New Product
      </a>

      <hr className="w-[90%] my-3 opacity-20 " />
      <h1 className="text-2xl  mb-3 w-[80%]">Category Filter</h1>
      <div className=" w-[80%]">
        {allCategories.map((c, i) => (
          <Link
            key={i}
            to={`/?category=${c}`}
            className="flex items-center mb-3"
          >
            <span
              style={{ background: color() }}
              className="flex items-center mr-2 w-[15px] h-[15px]  rounded-full"
            ></span>
            {c}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Nav;
