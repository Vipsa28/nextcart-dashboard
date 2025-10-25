import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import { useCart } from "../context/CartContext";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function UserDashboard() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const { addToCart } = useCart();

  // 🔄 Fetch Products
  useEffect(() => {
    const fetchData = async () => {
      const { data } = await getProducts();
      setProducts(data);
    };
    fetchData();
  }, []);

  const categories = ["all", "electronics", "fashion", "home", "beauty"];

  const filtered = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🖼️ Hero banner images
  const banners = [
    {
      img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
      title: "Biggest Electronics Sale!",
      subtitle: "Up to 50% off on smartphones, TVs, and laptops",
      btnText: "Shop Electronics",
      btnLink: "#electronics",
    },
    {
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80",
      title: "New Season, New Style 👗",
      subtitle: "Discover the latest trends in fashion",
      btnText: "Explore Fashion",
      btnLink: "#fashion",
    },
    {
      img: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1600&q=80",
      title: "Home & Living Collection 🏠",
      subtitle: "Upgrade your space with beautiful décor",
      btnText: "Shop Home",
      btnLink: "#home",
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    arrows: false,
    speed: 1000,
    pauseOnHover: false,
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
      {/* 🌟 Hero Banner */}
      <div className="relative w-full h-[400px] overflow-hidden">
        <Slider {...sliderSettings}>
          {banners.map((banner, index) => (
            <div key={index} className="relative">
              <img
                src={banner.img}
                alt={`banner-${index}`}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-start justify-center px-12 text-white">
                <h2 className="text-3xl md:text-5xl font-bold mb-3 drop-shadow-lg">
                  {banner.title}
                </h2>
                <p className="text-lg md:text-xl mb-5 max-w-xl">
                  {banner.subtitle}
                </p>
                <a
                  href={banner.btnLink}
                  className="bg-yellow-400 text-gray-900 font-semibold px-6 py-3 rounded-md hover:bg-yellow-300 transition"
                >
                  {banner.btnText}
                </a>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* 🏷️ Categories */}
      <div className="flex justify-center flex-wrap gap-3 bg-white py-4 shadow-sm">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-full border font-medium ${
              category === c
                ? "bg-yellow-400 border-yellow-400 text-gray-900"
                : "bg-white hover:bg-yellow-100 border-gray-300"
            }`}
          >
            {c.charAt(0).toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      {/* 🛍️ Product Grid */}
      <main className="grid gap-6 p-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 flex-1">
        {filtered.length > 0 ? (
          filtered.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition-transform transform hover:scale-105"
            >
              <img
                src={
                  p.image ||
                  "https://via.placeholder.com/300x300.png?text=No+Image"
                }
                alt={p.name}
                className="w-full h-64 object-cover rounded-t-lg border-b"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://via.placeholder.com/300x300.png?text=No+Image";
                }}
              />
              <div className="p-4">
                <h2 className="font-semibold text-lg truncate">{p.name}</h2>
                <p className="text-gray-700 font-medium">${p.price}</p>
                <button
                  onClick={() => addToCart(p)}
                  className="mt-3 w-full bg-yellow-400 text-gray-900 py-2 rounded-md hover:bg-yellow-500 font-semibold"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-4 text-center text-gray-400 text-lg">
            No products found
          </p>
        )}
      </main>

     
    </div>
  );
}
