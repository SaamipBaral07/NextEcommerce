
"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import ProductList from "@/components/products/ProductList";
import Subscribe from "@/components/Subscribe";
import Footer from "@/components/Footer";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("");

  return (
    <>
      <Navbar />
      <Hero />
      <Categories onSelectCategory={setSelectedCategory} />
      <ProductList selectedCategory={selectedCategory} />
      <Subscribe />
      <Footer />
    </>
  );
}
