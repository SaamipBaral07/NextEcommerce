"use client";
import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full w-full md:w-80"
    >
      <Search size={18} className="text-gray-500" />
      <input
        className="bg-transparent outline-none w-full text-sm"
        placeholder="Search products..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </form>
  );
}
