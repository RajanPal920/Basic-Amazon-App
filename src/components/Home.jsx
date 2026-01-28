import Nav from "./Nav";
import { Link, useLocation } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { ProductContext } from "../utils/context";
import axios from "../utils/axios";

const Home = () => {
  const { product } = useContext(ProductContext);
  const { search } = useLocation();

  const category = decodeURIComponent(search.split("=")[1] || "");
  const [filterProduct, setFilterProduct] = useState([]);
  const [loading, setLoading] = useState(true);

  const fakeStoreCategories = [
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];

  const getproductcategory = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/products/category/${category}`);
      console.log(data);
      // Combine API products with custom products of the same category
      const customProductsInCategory =
        product && Array.isArray(product)
          ? product.filter((p) => p.category === category)
          : [];
      const combined = [...data, ...customProductsInCategory];
      setFilterProduct(combined);
    } catch (error) {
      console.error(error);
      setFilterProduct([]);
    } finally {
      setLoading(false);
    }
  };

  const getAllProducts = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/products`);
     
      // Combine fake store API products with custom products
      const customProducts = product && Array.isArray(product) ? product : [];
      const combined = [...data, ...customProducts];
      setFilterProduct(combined);
    } catch (error) {
      console.error(error);
      // If API fails, show custom products
      setFilterProduct(product && Array.isArray(product) ? product : []);
    } finally {
      setLoading(false);
    }
  };

  const filterByCustomCategory = () => {
    // Filter only custom products by category
    const customProducts =
      product && Array.isArray(product)
        ? product.filter((p) => p.category === category)
        : [];
    setFilterProduct(customProducts);
    setLoading(false);
  };

  useEffect(() => {
    if (category) {
      // Check if it's a fake store category or custom category
      if (fakeStoreCategories.includes(category)) {
        getproductcategory();
      } else {
        filterByCustomCategory();
      }
    } else {
      // Load all products (API + custom)
      getAllProducts();
    }
  }, [category, product]);

  return (
    <>
      <Nav />

      <div className="w-[85%] py-10 px-5 flex flex-wrap overflow-x-hidden overflow-y-auto">
        {loading ? (
          <p className="text-gray-500">Loading products...</p>
        ) : filterProduct?.length > 0 ? (
          filterProduct.map((p, i) => (
            <Link
              key={p.id || i}
              to={`/details/${p.id}`}
              className="mr-3 mb-5 card p-5 bg-blue-100 shadow rounded w-[19%] h-[48vh] flex justify-center items-center flex-col "
            >
              <div
                className="hover:scale-110 ease-in-out duration-500 mb-5 w-full h-[80%] bg-cover bg-no-repeat bg-center rounded-lg object-cover"
                style={{
                  backgroundImage: `url(${p.image})`,
                }}
              ></div>

              <h1 className="hover:text-blue-500 uppercase text-xs font-medium">
                {p.title}
              </h1>
            </Link>
          ))
        ) : (
          <p className="text-gray-500">No products found</p>
        )}
      </div>
    </>
  );
};

export default Home;
