"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

export default function OrderModal({ isOpen, onClose, productName }: OrderModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900">
                Request an Order {productName && <span className="text-sky-500 font-normal text-lg ml-1">- {productName}</span>}
              </h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              >
                <X size={24} />
              </button>
            </div>

            {/* Form Area (Scrollable) */}
            <div className="p-6 overflow-y-auto custom-scrollbar">
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                
                {/* Name */}
                <div>
                  <input
                    type="text"
                    placeholder="Name*"
                    required
                    className="w-full bg-gray-100/80 border-none rounded-md px-4 py-3.5 text-gray-700 placeholder:text-gray-500 focus:ring-2 focus:ring-sky-500/50 outline-none transition-all"
                  />
                </div>

                {/* Contact & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    placeholder="Contact Number*"
                    required
                    className="w-full bg-gray-100/80 border-none rounded-md px-4 py-3.5 text-gray-700 placeholder:text-gray-500 focus:ring-2 focus:ring-sky-500/50 outline-none transition-all"
                  />
                  <input
                    type="email"
                    placeholder="Email*"
                    required
                    className="w-full bg-gray-100/80 border-none rounded-md px-4 py-3.5 text-gray-700 placeholder:text-gray-500 focus:ring-2 focus:ring-sky-500/50 outline-none transition-all"
                  />
                </div>

                {/* GSTIN & Quantity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="GSTIN"
                    className="w-full bg-gray-100/80 border-none rounded-md px-4 py-3.5 text-gray-700 placeholder:text-gray-500 focus:ring-2 focus:ring-sky-500/50 outline-none transition-all"
                  />
                  <input
                    type="number"
                    min="1"
                    placeholder="Product Quantity*"
                    required
                    className="w-full bg-gray-100/80 border-none rounded-md px-4 py-3.5 text-gray-700 placeholder:text-gray-500 focus:ring-2 focus:ring-sky-500/50 outline-none transition-all"
                  />
                </div>

                {/* Address */}
                <div>
                  <textarea
                    placeholder="Address"
                    rows={3}
                    className="w-full bg-gray-100/80 border-none rounded-md px-4 py-3.5 text-gray-700 placeholder:text-gray-500 focus:ring-2 focus:ring-sky-500/50 outline-none transition-all resize-y"
                  />
                </div>

                {/* Remark */}
                <div>
                  <textarea
                    placeholder="Remark"
                    rows={3}
                    className="w-full bg-gray-100/80 border-none rounded-md px-4 py-3.5 text-gray-700 placeholder:text-gray-500 focus:ring-2 focus:ring-sky-500/50 outline-none transition-all resize-y"
                  />
                </div>

                {/* Footer / Submit Button */}
                <div className="pt-6 mt-2 border-t border-gray-100 flex justify-end">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-8 rounded flex items-center justify-center transition-colors shadow-sm"
                  >
                    BUY NOW
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
