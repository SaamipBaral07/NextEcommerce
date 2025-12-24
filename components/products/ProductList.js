"use client";

import { useEffect, useState, useMemo } from "react";
import { fetchProducts } from "@/lib/api";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import SearchBar from "./SearchBar";

const LIMIT = 8;

export default function ProductList({ selectedCategory }) {
  const [allProducts, setAllProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts().then(setAllProducts).catch(console.error);
  }, []);

  // Filter by category AND search
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by search
    if (search) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    return filtered;
  }, [allProducts, selectedCategory, search]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / LIMIT);

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * LIMIT;
    return filteredProducts.slice(start, start + LIMIT);
  }, [filteredProducts, page]);

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  return (
    <section className="container mx-auto py-20">
      <div className="flex flex-col items-center gap-6 mb-12">
        <h2 className="text-3xl font-semibold text-center">
          {selectedCategory ? `${selectedCategory} - Products` : "Our Products"}
        </h2>
        <div className="w-full max-w-md">
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      {paginatedProducts.length === 0 ? (
        <p className="text-center text-gray-500 mt-20">
          No products found.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </section>
  );
}
