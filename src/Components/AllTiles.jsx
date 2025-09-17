import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import TilesInfo from "../Components/TilesInfo";
import Footer from "../Components/Footer";
import Filters from "../Components/Filters";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DynamicTilesPage from "../Components/DynamicTilesPage";
import "../Style/alltiles.css";
import Navbar from "../Components/Navbar";

const categories = [
  { id: "all", name: "Tiles", img: "/images/all-tiles.jpg" },
  { id: "floor", name: "Floor Tiles", img: "/images/floor.jpg" },
  { id: "wall", name: "Wall Tiles", img: "/images/wall.jpg" },
  { id: "bathroom", name: "Bathroom Tiles", img: "/images/bathroom.jpg" },
  { id: "kitchen", name: "Kitchen Tiles", img: "/images/kitchen.jpg" },
  { id: "living", name: "Living Room Tiles", img: "/images/living.jpg" },
  { id: "outdoor", name: "Outdoor Tiles", img: "/images/outdoor.jpg" },
  { id: "parking", name: "Parking Tiles", img: "/images/parking.jpg" },
  { id: "vitrified", name: "Vitrified Tiles", img: "/images/vitrified.jpg" },
];

const createProducts = (categoryId, count, startIndex = 1) =>
  Array.from({ length: count }).map((_, idx) => {
    const i = startIndex + idx;
    return {
      id: `${categoryId}-${i}`,
      title: `${categoryId.charAt(0).toUpperCase() + categoryId.slice(1)} Tile ${i}`,
      category: categoryId,
      price: 90 + i,
      img: "/images/product-placeholder.jpg",
    };
  });

const productsData = [
  ...createProducts("floor", 50, 1),
  ...createProducts("wall", 50, 1),
  ...createProducts("bathroom", 50, 1),
  ...createProducts("kitchen", 50, 1),
  ...createProducts("living", 50, 1),
  ...createProducts("outdoor", 50, 1),
  ...createProducts("parking", 50, 1),
  ...createProducts("vitrified", 50, 1),
];

export default function AllTiles() {
  const { category } = useParams();
  const navigate = useNavigate();

  const INITIAL_LOAD = 12;
  const initialCategory = category ?? "all";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [visibleCount, setVisibleCount] = useState(INITIAL_LOAD);
  const [sortBy, setSortBy] = useState("new");

  // mobile drawers
  const [showFilters, setShowFilters] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  // detect mobile
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const scrollRef = useRef(null);
  const scrollLeft = () =>
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  const scrollRight = () =>
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });

  useEffect(() => {
    setActiveCategory(initialCategory);
    setVisibleCount(INITIAL_LOAD);
  }, [category]);

  const handleTopCategoryClick = (catId) => {
    if (catId === "all") navigate("/tiles");
    else navigate(`/tiles/${catId}`);
    setActiveCategory(catId);
    setVisibleCount(INITIAL_LOAD);
    window.scrollTo({ top: 200, behavior: "smooth" });
    setShowSidebar(false); // close sidebar on click
  };

  const filteredSortedProducts = useMemo(() => {
    let arr =
      activeCategory === "all"
        ? [...productsData]
        : productsData.filter((p) => p.category === activeCategory);

    if (sortBy === "price-asc") arr.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") arr.sort((a, b) => b.price - a.price);

    return arr;
  }, [activeCategory, sortBy]);

  const visibleProducts = filteredSortedProducts.slice(0, visibleCount);
  const allShown = visibleCount >= filteredSortedProducts.length;

  return (
    <>
      <Navbar onMenuClick={() => setShowSidebar(true)} />
      <div className="alltiles-page container">
        {/* ✅ Categories carousel */}
        <div className="top-cats-container">
          <div className="top-cats-row" ref={scrollRef}>
            {categories.map((c) => (
              <button
                key={c.id}
                className={`top-cat ${activeCategory === c.id ? "active" : ""}`}
                onClick={() => handleTopCategoryClick(c.id)}
              >
                <img src={c.img} alt={c.name} />
                <div className="top-cat-name">{c.name}</div>
              </button>
            ))}
          </div>
          <button className="carousel-btn left" onClick={scrollLeft}>
            <ChevronLeft size={20} />
          </button>
          <button className="carousel-btn right" onClick={scrollRight}>
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="page-body">
          {/* Sidebar filters (desktop only) */}
          <div className="filters-col desktop-only">
            <Filters />
          </div>

          <main className="content-col">
            <nav className="breadcrumb">
              <Link to="/">Home</Link>
              <span> &raquo; </span>
              <Link to="/tiles" onClick={() => handleTopCategoryClick("all")}>
                Tiles
              </Link>
              {activeCategory !== "all" && (
                <>
                  <span> &raquo; </span>
                  <span className="crumb-current">
                    {categories.find((x) => x.id === activeCategory)?.name ||
                      activeCategory}
                  </span>
                </>
              )}
            </nav>

            <div className="title-row">
              <h1 className="page-title">
                {categories.find((x) => x.id === activeCategory)?.name ||
                  (activeCategory === "all" ? "Tiles" : activeCategory)}
              </h1>

              {/* Sort dropdown (desktop only) */}
              <div className="sort-box desktop-only">
                <label>Sort by</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="new">New Arrival</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* ✅ Mobile inline Filters ABOVE products */}
            {isMobile && (
              <div className="filters-col mobile-inline">
                <Filters />
              </div>
            )}

            {/* ✅ Product Grid */}
            <div className="product-grid">
              {visibleProducts.map((p) => (
                <article key={p.id} className="product-card">
                  <div className="thumb">
                    <img src={p.img} alt={p.title} />
                  </div>
                  <div className="card-body">
                    <h4>{p.title}</h4>
                    <div className="price">₹{p.price}/Sq.Ft</div>
                  </div>
                </article>
              ))}
            </div>

            {filteredSortedProducts.length > INITIAL_LOAD && (
              <div className="loadmore-wrap">
                <button
                  className="loadmore-btn"
                  onClick={() =>
                    allShown
                      ? setVisibleCount(INITIAL_LOAD)
                      : setVisibleCount(filteredSortedProducts.length)
                  }
                >
                  {allShown ? "Load Less" : "Load More.."}
                </button>
              </div>
            )}

            <TilesInfo category={activeCategory} />
            <DynamicTilesPage />
          </main>
        </div>
      </div>

      {/* ✅ Mobile Sidebar Drawer */}
      {showSidebar && (
        <>
          <div className="overlay" onClick={() => setShowSidebar(false)}></div>
          <div className={`sidebar ${showSidebar ? "open" : ""}`}>
            <button
              className="close-btn"
              onClick={() => setShowSidebar(false)}
            >
              ✕
            </button>
            <nav className="accordion">
              {categories.map((c) => (
                <div key={c.id} className="accordion-item">
                  <button
                    className="accordion-btn"
                    onClick={() => handleTopCategoryClick(c.id)}
                  >
                    {c.name}
                  </button>
                </div>
              ))}
            </nav>

            {/* Filters inside sidebar */}
            <div className="sidebar-filters">
              <h4>Filters</h4>
              <Filters />
            </div>
          </div>
        </>
      )}

      {/* ✅ Mobile Filter Drawer */}
      {showFilters && (
        <div className="drawer-overlay" onClick={() => setShowFilters(false)}>
          <div
            className="drawer slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <h3>Filters</h3>
              <button
                className="close-btn"
                onClick={() => setShowFilters(false)}
              >
                ✕
              </button>
            </div>
            <Filters />
          </div>
        </div>
      )}

      {/* ✅ Mobile Sort Drawer */}
      {showSort && (
        <div className="drawer-overlay" onClick={() => setShowSort(false)}>
          <div
            className="drawer slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <h3>Sort By</h3>
              <button className="close-btn" onClick={() => setShowSort(false)}>
                ✕
              </button>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ width: "100%", padding: "0.5rem", marginTop: "1rem" }}
            >
              <option value="new">New Arrival</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
