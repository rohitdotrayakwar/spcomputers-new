"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import Image from "next/image";
import Link from "next/link";
import OrderModal from "../components/OrderModal";

const allProducts = [
  {
    id: 1,
    title: "CCTV CAMERA",
    price: "₹1200/-",
    image: "/cctv.png",
    description: "High-definition dome camera for indoor and outdoor surveillance."
  },
  {
    id: 4,
    title: "IT & NETWORKING",
    price: "₹500/-",
    image: "/it-networking.png",
    description: "Comprehensive IT infrastructure and professional networking solutions."
  },
  {
    id: 5,
    title: "INTRUDER SYSTEM",
    price: "₹15000/-",
    image: "/intruder.png",
    description: "Advanced intruder detection and security alarm systems for total safety."
  },
  {
    id: 6,
    title: "FIRE ALARM SYSTEM",
    price: "₹3250/-",
    image: "/fire-alarm.png",
    description: "Reliable fire detection and alarm systems to protect your premises."
  },
  {
    id: 2,
    title: "EPABX & INTERCOM SYSTEM",
    price: "₹8000/-",
    image: "/intercom.png",
    description: "Advanced intercom system for seamless office communication."
  },
  {
    id: 3,
    title: "PA SYSTEM",
    price: "₹15000/-",
    image: "/pa-system.png",
    description: "Public address system for announcements and background music."
  },
  {
    id: 7,
    title: "Coming Soon",
    price: "-",
    image: "/cctv.png",
    description: "More advanced technical solutions arriving soon."
  },
  {
    id: 8,
    title: "Coming Soon",
    price: "-",
    image: "/cctv.png",
    description: "New product line for smart office automation."
  },
  {
    id: 9,
    title: "Coming Soon",
    price: "-",
    image: "/cctv.png",
    description: "High-performance security servers coming soon."
  },
];

export default function ProductsPage() {
  const whatsappNumber = "916354170064";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  const handleBuyNowClick = (productTitle: string) => {
    setSelectedProduct(productTitle);
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen bg-white relative">
      <Navbar />
      
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="mb-16">
            <Link href="/" className="text-sm text-gray-500 hover:text-sky-500 transition-colors mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold text-[#111] mb-6 tracking-tight">
              All Products
            </h1>
            <p className="text-lg text-[#666] max-w-2xl leading-relaxed">
              Explore our range of premium IT infrastructure and security products. 
              We provide installation and ongoing support for all our systems.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProducts.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.05}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full border border-gray-100 p-6 group">
                <div className="aspect-square relative mb-6 rounded-xl overflow-hidden bg-[#fcfcfc]">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-700 p-4"
                  />
                </div>

                <div className="flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 tracking-tight">
                    {product.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  <p className="text-sky-500 font-bold text-xl mb-8 tracking-tight">
                    {product.price}
                  </p>

                  <div className="mt-auto space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <a 
                        href={`mailto:spcomputers.dhd@gmail.com?subject=Inquiry for ${product.title}`}
                        className="py-3 px-4 bg-white border border-gray-200 text-gray-700 text-xs font-bold rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-center uppercase"
                      >
                        Inquiry
                      </a>
                      <a 
                        href={`https://wa.me/${whatsappNumber}?text=Hi, I am interested in ${product.title}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-3 px-4 bg-[#25D366] text-white text-xs font-bold rounded-lg hover:bg-[#128C7E] transition-colors shadow-sm text-center uppercase"
                      >
                        WhatsApp
                      </a>
                    </div>
                    <button 
                      onClick={() => handleBuyNowClick(product.title)}
                      className="w-full py-4 px-4 bg-black text-white text-xs font-bold rounded-lg hover:bg-sky-500 transition-colors shadow-lg uppercase tracking-widest"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Footer />
      
      <OrderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        productName={selectedProduct} 
      />
    </main>
  );
}
