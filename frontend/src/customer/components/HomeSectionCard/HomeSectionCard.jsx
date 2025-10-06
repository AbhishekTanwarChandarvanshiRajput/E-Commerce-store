import React from 'react';

export default function HomeSectionCard({product}) {
  return (
    <div className="cursor-pointer flex flex-col items-center bg-white rounded-lg shadow-lg overflow-hidden w-[15rem] mx-3 ">
      <div className="w-64 h-80 border rounded-lg overflow-hidden shadow-lg">
        <img
          src={product.imageUrl}
          alt=""
          className="w-full h-48 object-cover object-top"
        />
        <div className="p-4">
          <h2 className="text-lg font-bold">{product.brand}</h2>
          
          <p className="text-gray-600">{product.title}</p>
        </div>
      </div>
    </div>
  );
}
