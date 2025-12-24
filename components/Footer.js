import {
  HeadphonesIcon,
  HelpCircle,
  Truck,
  RotateCcw,
  Zap,
  Code2,
  Palette,
  TrendingUp,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white text-sm">
      <div className="container mx-auto px-10 py-14">
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <h4 className="font-semibold text-lg mb-4">ECOM</h4>
            <p className="text-gray-400 max-w-xs">
              Modern e-commerce UI built with Next.js and Tailwind CSS.
            </p>
          </div>

          {/* Support */}
          <div>
            <h5 className="font-medium mb-4">Support</h5>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-3 hover:text-white cursor-pointer transition">
                <HeadphonesIcon size={18} /> Help Center
              </li>
              <li className="flex items-center gap-3 hover:text-white cursor-pointer transition">
                <HelpCircle size={18} /> FAQs
              </li>
              <li className="flex items-center gap-3 hover:text-white cursor-pointer transition">
                <Truck size={18} /> Shipping
              </li>
              <li className="flex items-center gap-3 hover:text-white cursor-pointer transition">
                <RotateCcw size={18} /> Returns
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h5 className="font-medium mb-4">Services</h5>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-3 hover:text-white cursor-pointer transition">
                <Palette size={18} /> Product Design
              </li>
              <li className="flex items-center gap-3 hover:text-white cursor-pointer transition">
                <Code2 size={18} /> Development
              </li>
              <li className="flex items-center gap-3 hover:text-white cursor-pointer transition">
                <Zap size={18} /> Branding
              </li>
              <li className="flex items-center gap-3 hover:text-white cursor-pointer transition">
                <TrendingUp size={18} /> Marketing
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h5 className="font-medium mb-4">Social</h5>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer transition">
                <Facebook size={18} /> Facebook
              </li>
              <li className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer transition">
                <Instagram size={18} /> Instagram
              </li>
              <li className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer transition">
                <Twitter size={18} /> Twitter
              </li>
              <li className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer transition">
                <Linkedin size={18} /> LinkedIn
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500">
          © 2025 ECOM. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
