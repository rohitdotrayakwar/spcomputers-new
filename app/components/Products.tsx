"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import OrderModal from "./OrderModal";

const products = [
  {
    id: 1,
    title: "CCTV CAMERA",
    price: "₹1200/-",
    image: "/cctv.png",
  },
  {
    id: 4,
    title: "IT & NETWORKING",
    price: "₹500/-",
    image: "/it-networking.png",
  },
  {
    id: 5,
    title: "INTRUDER SYSTEM",
    price: "₹15000/-",
    image: "/intruder.png",
  },
  {
    id: 6,
    title: "FIRE ALARM SYSTEM",
    price: "₹3250/-",
    image: "/fire-alarm.png",
  },
  {
    id: 2,
    title: "EPABX & INTERCOM SYSTEM",
    price: "₹8000/-",
    image: "/intercom.png",
  },
  {
    id: 3,
    title: "PA SYSTEM",
    price: "₹15000/-",
    image: "/pa-system.png",
  },
];

export default function Products() {
  const whatsappNumber = "916354170064";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  const handleBuyNowClick = (productTitle: string) => {
    setSelectedProduct(productTitle);
    setIsModalOpen(true);
  };

  return (
    <section id="products" className="py-24 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#111] mb-4">Products</h2>
            <div className="w-20 h-1 bg-gray-200 mx-auto"></div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {products.slice(0, 3).map((product, index) => (
            <Reveal key={product.id} delay={index * 0.1}>
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-full border border-gray-100 p-4 group">
                {/* Image Placeholder/Container */}
                <div className="aspect-square relative mb-6 rounded-lg overflow-hidden bg-white">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-500 p-2"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col text-center">
                  <h3 className="text-sm font-bold text-gray-800 mb-2 uppercase tracking-tight h-10 flex items-center justify-center px-2">
                    {product.title}
                  </h3>
                  <p className="text-sky-500 font-bold text-lg mb-6 tracking-tight">
                    {product.price}
                  </p>

                  <div className="mt-auto space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <a 
                        href={`mailto:spcomputers.dhd@gmail.com?subject=Inquiry for ${product.title}`}
                        className="py-2 px-4 bg-white border border-gray-200 text-gray-700 text-xs font-medium rounded-md hover:bg-gray-50 transition-colors shadow-sm text-center"
                      >
                        Inquiry
                      </a>
                      <a 
                        href={`https://wa.me/${whatsappNumber}?text=Hi, I am interested in ${product.title}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-4 bg-[#25D366] text-white text-xs font-medium rounded-md hover:bg-[#128C7E] transition-colors shadow-sm text-center"
                      >
                        WhatsApp
                      </a>
                    </div>
                    <button 
                      onClick={() => handleBuyNowClick(product.title)}
                      className="w-full py-3 px-4 bg-black text-white text-sm font-bold rounded-md hover:bg-sky-500 transition-colors shadow-md uppercase tracking-wide"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.4}>
          <div className="text-center">
            <Link 
              href="/products"
              className="inline-flex items-center justify-center px-10 py-3 bg-black text-white text-sm font-semibold rounded-md hover:bg-sky-500 transition-all transform hover:scale-105"
            >
              View All Products
            </Link>
          </div>
        </Reveal>
      </div>
      
      <OrderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        productName={selectedProduct} 
      />
    </section>
  );
}
