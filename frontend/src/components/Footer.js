import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#111827] text-white py-12">
      <div className="container mx-auto px-10">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          
          {/* Column 1: Logo & Name */}
          <div>
            <div className="flex items-center space-x-3">
              {/* Small Logo */}
              <img src="/logo.png" alt="Logo" className="w-12 h-12" />
              <h2 className="text-2xl font-bold">CyberEdu</h2>
            </div>
            <p className="text-gray-400 text-sm mt-3">
              Empowering cybersecurity awareness & education.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li><a href="#" className="hover:text-white">Home</a></li>
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Courses</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Resources</h3>
            <ul className="text-gray-400 text-sm space-y-2">
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Guides</a></li>
              <li><a href="#" className="hover:text-white">Cybersecurity Tips</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact</h3>
            <p className="text-gray-400 text-sm">📧 Email: support@cyberedu.com</p>
            <p className="text-gray-400 text-sm">📞 Phone: +123 456 7890</p>
          </div>

        </div>

        {/* Bottom Copyright Text */}
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} CyberEdu. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
