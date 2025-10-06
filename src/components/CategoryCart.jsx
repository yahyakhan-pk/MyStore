import React from "react";

function CategoryCart({ image, name, description }) {
  return (
    <div className="border border-gray-200 hover:border-gray-300 hover:shadow-md hover:scale-[1.02] transition-transform rounded-xl overflow-hidden bg-white">
      <div className="flex justify-between items-center p-5">
        {/* Left Section (Text + Button) */}
        <div className="space-y-3 w-2/3">
          <h3 className="font-semibold text-lg text-gray-800 leading-snug">
            {name}
          </h3>
          <p className="text-gray-500 text-sm line-clamp-2">{description}</p>

          {/* Add to Cart Button */}
          <button
            className="bg-green-600 text-white text-xs font-medium px-3 py-1.5 rounded-full hover:bg-green-700 hover:shadow-md transition-all duration-300"
            onClick={() => alert(`${name} added to cart!`)}
          >
            + Add Product
          </button>
        </div>

        {/* Right Section (Image) */}
        <div className="w-[110px] h-[90px] flex-shrink-0">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover rounded-md transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
}

export default CategoryCart;
