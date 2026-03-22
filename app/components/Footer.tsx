import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white py-16 border-t border-sky-900/30 shadow-[0_-1px_10px_rgba(14,165,233,0.1)]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="flex items-center gap-3 mb-6 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#333]">
              <Image 
                src="/logo.png" 
                alt="SP Computers Logo" 
                fill 
                className="object-cover"
              />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-white">
              SP COMPUTERS
            </span>
          </Link>
          <p className="mt-4 text-[#888] max-w-sm text-sm leading-relaxed">
            Providing premium IT solutions, networking installation, CCTV
            surveillance, and ELV systems integration since inception.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-white">Services</h4>
          <ul className="space-y-2 text-sm text-[#888]">
            <li>IT Solutions</li>
            <li>Network Installation</li>
            <li>CCTV Surveillance</li>
            <li>Access Control</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-white">Contact</h4>
          <ul className="space-y-4 text-sm text-[#888]">
            <li className="flex items-start gap-3">
              <span className="mt-1">📍</span>
              <span>
                Apmc Building, Raliyati Rd, Opp. Navkar Nagar,<br />
                Govindnagar, Dahod, Gujarat, India - 389151
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span>📞</span>
              <a href="tel:+916354170064" className="hover:text-white transition-colors">
                +91 6354170064
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-green-500">💬</span>
              <a 
                href="https://wa.me/916354170064" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp Us
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span>✉️</span>
              <a href="mailto:spcomputers.dhd@gmail.com" className="hover:text-white transition-colors">
                spcomputers.dhd@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-[#333] flex flex-col md:flex-row justify-between items-center text-xs text-[#666]">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <p>© {new Date().getFullYear()} S P Computers. All rights reserved.</p>
        </div>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <Link href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
