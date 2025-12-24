const BASE_URL = "https://fakeapi.net";

export const fetchProducts = async () => {
  const res = await fetch(`${BASE_URL}/products?limit=1000`);

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();

  // Normalize - fakeapi.net returns { data: [...] }
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.products)) return data.products;
  if (Array.isArray(data)) return data;

  return [];
};

export const fetchCategories = async () => {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return await res.json();
};
