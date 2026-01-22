"use client";
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { products } from '../app/data';

export default function Home() {
  useEffect(() => {
    const snapScript = "https://app.sandbox.midtrans.com/snap/snap.js"
    const clientKey = process.env.NEXT_PUBLIC_CLIENT
    const script = document.createElement('script')
    script.src = snapScript
    script.setAttribute('data-client-key', clientKey)
    script.async = true

    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, []);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300); 
  };

  return (
    <main className="bg-white min-h-screen pb-20">
      <Navbar />
      
      <div className='mt-20'>
      <Banner />
      </div>

      <section className="w-full px-8 lg:px-0 lg:w-5/6 mx-auto mt-16 mb-28">
        <div className="w-full flex flex-col">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="flex flex-col gap-4">
              <h1 className="text-xl font-semibold border-b pb-4">New Arrivals</h1>
              {products.newArrivals.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onClick={handleProductClick} 
                />
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h1 className="text-xl font-semibold border-b pb-4">Trending</h1>
              {products.trending.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onClick={handleProductClick} 
                />
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <h1 className="text-xl font-semibold border-b pb-4">Top Rated</h1>
              {products.topRated.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onClick={handleProductClick} 
                />
              ))}
            </div>

          </div>
        </div>
      </section>

      <footer className="bg-[#212121] py-10 text-center -mb-28">
        <div className="flex flex-col items-center gap-4">
          <img src="/assets/images/payment.png" alt="Payment" className="w-80" />
          <h4 className="text-gray-500 font-semibold">Copyright © Ageng Puji Pangestu.</h4>
        </div>
      </footer>

      <ProductModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        product={selectedProduct} 
      />
    </main>
  );
}