import React, { useState } from 'react';
import { products } from '@/app/data';
import { IoCloseCircleOutline, IoBagCheckOutline, IoRemove, IoAdd } from "react-icons/io5";

const ProductModal = ({ product, isOpen, onClose }) => {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !product) return null;

  const decreaseQuantity = () => {
    setQuantity((prevState) => (quantity > 1 ? prevState - 1 : 1));
  };

  const increaseQuantity = () => {
    setQuantity((prevState) => prevState + 1);
  };

  const checkout = async () => {
    const data = {
      id: product.id,
      productName: product.title,
      price: product.price,
      quantity: quantity,
    }

    const response = await fetch("/api/tokenizer", {
        method: "POST",
        body: JSON.stringify(data)
    })

    const requestData = await response.json()
    window.snap.pay(requestData.token)
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]" onClick={onClose}>
      <div 
        className="bg-white p-6 rounded-2xl shadow-2xl w-11/12 md:w-3/5 lg:w-1/2 flex flex-col md:flex-row gap-6 relative"
        onClick={(e) => e.stopPropagation()} 
      >
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 text-2xl text-gray-500 hover:text-red-500 transition">
          <IoCloseCircleOutline />
        </button>

        {/* Image Section */}
        <div className="w-full md:w-1/2 h-64 md:h-auto bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
          <img src={product.image} alt={product.title} className="w-full h-full object-contain hover:scale-110 transition duration-500" />
        </div>

        {/* Details Section */}
        <div className="w-full md:w-1/2 flex flex-col justify-between">
          <div>
            <span className="text-red-400 font-bold text-sm tracking-wider uppercase">{product.category}</span>
            <h2 className="text-3xl font-bold text-gray-800 mt-2 mb-2">{product.title}</h2>
            
            <div className="flex items-center gap-4 mb-4">
              <span className="text-3xl font-bold text-gray-900">Rp. {product.price}</span>
              <s className="text-gray-400 text-lg">Rp. {product.oldPrice}</s>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {product.description || "Lorem ipsum dolor sit amet, consectetur adipiscing elit."}
            </p>
          </div>

          {/* Bagian Bawah: Quantity & Checkout */}
          <div className="flex flex-col gap-4">
            
            {/* UI Quantity Selector (Tambahan agar logic tutorial jalan) */}
            <div className="flex items-center justify-between border-t border-b py-2">
                <span className="text-gray-600 font-semibold">Quantity:</span>
                <div className="flex items-center gap-4 border rounded-lg px-2 py-1">
                    <button 
                        onClick={decreaseQuantity} 
                        className="text-gray-500 hover:text-red-500 transition p-1"
                    >
                        <IoRemove />
                    </button>
                    <span className="font-bold text-gray-800 w-4 text-center">{quantity}</span>
                    <button 
                        onClick={increaseQuantity} 
                        className="text-gray-500 hover:text-red-500 transition p-1"
                    >
                        <IoAdd />
                    </button>
                </div>
            </div>

            {/* Tombol Checkout */}
            <button 
              className="w-full bg-red-500 text-white py-4 rounded-xl font-bold hover:bg-red-600 hover:shadow-lg transition transform active:scale-95 flex items-center justify-center gap-2"
              onClick={checkout} 
            >
              <IoBagCheckOutline className="text-xl" />
              CHECKOUT NOW
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;