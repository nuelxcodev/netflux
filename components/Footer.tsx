import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#141414] text-gray-500 py-12 px-4 md:px-12 text-sm border-t border-gray-800 mt-auto">
      <div className="max-w-5xl mx-auto">
        <div className="flex gap-6 mb-6 text-white">
          <Facebook className="w-6 h-6 cursor-pointer hover:text-gray-300" />
          <Instagram className="w-6 h-6 cursor-pointer hover:text-gray-300" />
          <Twitter className="w-6 h-6 cursor-pointer hover:text-gray-300" />
          <Youtube className="w-6 h-6 cursor-pointer hover:text-gray-300" />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <ul className="space-y-3">
            <li className="hover:underline cursor-pointer">Audio Description</li>
            <li className="hover:underline cursor-pointer">Investor Relations</li>
            <li className="hover:underline cursor-pointer">Legal Notices</li>
          </ul>
          <ul className="space-y-3">
            <li className="hover:underline cursor-pointer">Help Center</li>
            <li className="hover:underline cursor-pointer">Jobs</li>
            <li className="hover:underline cursor-pointer">Cookie Preferences</li>
          </ul>
          <ul className="space-y-3">
            <li className="hover:underline cursor-pointer">Gift Cards</li>
            <li className="hover:underline cursor-pointer">Terms of Use</li>
            <li className="hover:underline cursor-pointer">Corporate Information</li>
          </ul>
          <ul className="space-y-3">
            <li className="hover:underline cursor-pointer">Media Center</li>
            <li className="hover:underline cursor-pointer">Privacy</li>
            <li className="hover:underline cursor-pointer">Contact Us</li>
          </ul>
        </div>
        
        <div className="mb-4">
          <button className="border border-gray-500 px-4 py-2 hover:text-white transition">
            Service Code
          </button>
        </div>
        
        <p>&copy; 2023-2024 Netflux, Inc.</p>
      </div>
    </footer>
  );
};

export default Footer;