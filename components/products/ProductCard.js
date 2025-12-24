

export default function ProductCard({ product }) {
  // Generate unique images based on product ID using Lorem Picsum
  // This gives different images for each product
  const imageUrl = `https://picsum.photos/400/400?random=${product.id}`;
  
  return (
    <div className="group bg-white rounded-2xl border hover:shadow-lg transition overflow-hidden">
      {/* Image */}
      <div className="bg-gray-100 flex items-center justify-center h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-gray-400 mb-1 capitalize">
          {product.category}
        </p>

        <h4 className="font-medium text-sm line-clamp-2">
          {product.title}
        </h4>

        <div className="flex items-center justify-between mt-3">
          <p className="font-semibold">${product.price}</p>
          <button className="text-xs px-4 py-2 border rounded-full hover:bg-black hover:text-white transition">
            View
          </button>
        </div>
      </div>
    </div>
  );
}
