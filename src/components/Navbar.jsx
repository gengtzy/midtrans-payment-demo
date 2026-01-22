import React from 'react';
import { IoPersonOutline, IoHeartOutline, IoBagHandleOutline, IoSearch } from "react-icons/io5";

const Navbar = () => {
  return (
    <header className="w-full border-b bg-white">
      <div className="flex flex-col items-center justify-between">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between p-6 md:px-24 gap-4">
          <h1 className="font-semibold text-4xl text-gray-800">Shoppink</h1>
          
          <div className="relative w-full sm:w-3/5">
            <input 
              className="w-full p-2 border rounded-xl pl-4 focus:outline-none focus:border-red-400" 
              placeholder="Enter Your Product Name..." 
              type="text" 
            />
            <button className="absolute right-2 top-2.5 text-gray-500 hover:text-red-400">
               <IoSearch size={20} />
            </button>
          </div>

          <div className="hidden md:flex gap-8 text-3xl text-gray-600">
            <IoPersonOutline className="cursor-pointer hover:text-red-400" />
            <div className="relative cursor-pointer hover:text-red-400">
              <span className="text-xs text-center font-semibold text-white absolute -top-1 -right-1 w-4 h-4 bg-red-400 rounded-full flex items-center justify-center">0</span>
              <IoHeartOutline />
            </div>
            <div className="relative cursor-pointer hover:text-red-400">
              <span className="text-xs text-center font-semibold text-white absolute -top-1 -right-1 w-4 h-4 bg-red-400 rounded-full flex items-center justify-center">0</span>
              <IoBagHandleOutline />
            </div>
          </div>
        </div>
      </div>
      {/* Navbar Menu Bawah (Desktop) bisa ditambahkan disini sesuai HTML lama */}
    </header>
  );
};

export default Navbar;