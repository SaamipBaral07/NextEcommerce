"use client";


import { useEffect, useState } from "react";
import {
  Watch,
  Refrigerator,
  Shirt,
  Smartphone,
  Sofa,
} from "lucide-react";
import { fetchCategories } from "@/lib/api";

const categoryIcons = {
  accessories: Watch,
  appliances: Refrigerator,
  clothing: Shirt,
  electronics: Smartphone,
  furniture: Sofa,
};

const categoryColors = [
  "bg-orange-50",
  "bg-green-50",
  "bg-pink-50",
  "bg-purple-50",
  "bg-blue-50",
  "bg-yellow-50",
];

export default function Categories({ onSelectCategory }) {
  const [categories, setCategories] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetchCategories().then(setCategories).catch(console.error);
  }, []);

  const displayedCategories = showAll ? categories : categories.slice(0, 6);

  return (
    <section className="container mx-auto py-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-semibold">Categories</h2>
        {categories.length > 6 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-cyan-50 text-sm px-4 py-2 rounded-full hover:bg-cyan-100"
          >
            {showAll ? "Show Less" : "View All Categories"}
          </button>
        )}
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
        {displayedCategories.map((category, index) => {
          const Icon =
            categoryIcons[category.toLowerCase()] || Smartphone;

          return (
            <div
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`flex flex-col items-center justify-center p-6 rounded-2xl cursor-pointer hover:shadow-md transition ${
                categoryColors[index % categoryColors.length]
              }`}
            >
              <div className="bg-white p-4 rounded-xl mb-4">
                <Icon size={32} />
              </div>
              <p className="text-sm font-medium capitalize">{category}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

