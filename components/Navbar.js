import {
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

export default function Navbar() {
  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto flex items-center justify-between py-4">
        
        {/* Left - Logo */}
        <h1 className="text-3xl font-black tracking-wider italic text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-700">
          ECOM
        </h1>

        {/* Center - Nav Links */}
        <ul className="hidden md:flex gap-8 text-sm font-semibold text-gray-700">
          <li className="cursor-pointer hover:text-black transition relative group">
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all" />
          </li>
          <li className="cursor-pointer hover:text-black transition relative group">
            Products
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all" />
          </li>
          <li className="cursor-pointer hover:text-black transition relative group">
            Blog
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all" />
          </li>
          <li className="cursor-pointer hover:text-black transition relative group">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all" />
          </li>
        </ul>

        {/* Right - Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            aria-label="Facebook"
            className="p-2 rounded-full hover:bg-blue-100 hover:text-blue-600 transition"
          >
            <Facebook size={20} />
          </a>

          <a
            href="#"
            aria-label="Instagram"
            className="p-2 rounded-full hover:bg-pink-100 hover:text-pink-600 transition"
          >
            <Instagram size={20} />
          </a>

          <a
            href="#"
            aria-label="Twitter"
            className="p-2 rounded-full hover:bg-cyan-100 hover:text-cyan-600 transition"
          >
            <Twitter size={20} />
          </a>
        </div>
      </div>
    </nav>
  );
}
