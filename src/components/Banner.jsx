"use client"; // Wajib karena pakai Swiper (interaktif)
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/scrollbar';
import { bannerData } from '../app/data';

const Banner = () => {
  return (
    <div className="banner mt-10 lg:-mt-4 flex items-center justify-center">
      <div className="w-full lg:w-5/6 relative h-64 lg:h-96 rounded-xl overflow-hidden">
        <Swiper
          modules={[Autoplay, Scrollbar]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          scrollbar={{ draggable: true }}
          loop={true}
          className="h-full w-full"
        >
          {bannerData.map((item) => (
            <SwiperSlide key={item.id}>
              <div 
                className="w-full h-full bg-cover bg-center flex items-center"
                style={{ backgroundImage: `url('${item.image}')` }}
              >
                <div className="w-3/4 md:w-1/2 ml-10 p-6 bg-white/80 lg:bg-transparent rounded-xl flex flex-col items-start gap-2">
                  <h3 className="text-red-500 text-lg font-bold">{item.title}</h3>
                  <h1 className="text-gray-800 text-2xl lg:text-4xl font-extrabold">{item.info}</h1>
                  <h4 className="text-gray-500 lg:text-xl">{item.price}</h4>
                  <button className="px-4 py-2 text-white bg-red-400 rounded-xl hover:bg-red-500 transition font-semibold">
                    {item.button}
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Banner;