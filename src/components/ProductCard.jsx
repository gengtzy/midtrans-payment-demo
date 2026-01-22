import React from 'react';

const ProductCard = ({ product, onClick }) => {
  return (
    <div 
      className="bg-white border shadow-sm rounded-lg flex items-center justify-start gap-2 cursor-pointer hover:shadow-md transition w-full h-28"
      onClick={() => onClick(product)}
    >
      <div className="w-20 h-20 p-2 shrink-0">
        <img 
          className="w-full h-full object-contain" 
          src={product.image} 
          alt={product.title} 
        />
      </div>
      <div className="text-gray-700">
        <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{product.title}</h4>
        <h4 className="text-xs text-gray-500">{product.category}</h4>
        <div className="flex items-center justify-start gap-4 mt-1">
          <strong className="text-red-400">Rp. {product.price}</strong>
          <s className="text-gray-500 text-xs">Rp. {product.oldPrice}</s>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;