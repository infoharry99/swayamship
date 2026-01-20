import logo from "../assets/logo2.png";
import googleplay from "../assets/googleplay.png";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-gray-300 pt-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* TOP SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* BRAND */}
          <div className="lg:col-span-1">
            <img src={logo} alt="Swayamship" className="h-8 mb-4" />

            <p className="text-sm leading-relaxed mb-4">
              Lorem ipsum is simply dummy text of the printing and typesetting
              industry. Lorem ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley.
            </p>

            <p className="text-sm mb-1">Email: sales@shipit.in</p>
            <p className="text-sm mb-4">Call: +91-630-917-2020</p>

            {/* SOCIAL ICONS */}

            <div className="flex gap-3 mb-4">
              {[
                { icon: <FaFacebookF />, label: "Facebook" },
                { icon: <FaLinkedinIn />, label: "LinkedIn" },
                { icon: <FaInstagram />, label: "Instagram" },
                { icon: <FaXTwitter />, label: "X" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="w-8 h-8 border border-gray-600 rounded
        flex items-center justify-center text-sm text-gray-400
        hover:border-primary hover:text-primary transition"
                  aria-label={item.label}
                >
                  {item.icon}
                </div>
              ))}
            </div>

            {/* PLAY STORE */}
            <img src={googleplay} alt="Google Play" className="h-10" />
          </div>

          {/* PRODUCTS */}
          <div>
            <h4 className="text-white font-medium mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li>Shiprocket Shipping</li>
              <li>ShiprocketX</li>
              <li>Shiprocket Fulfillment</li>
              <li>Shiprocket Engage 360</li>
              <li>Shiprocket Packaging</li>
              <li>Shiprocket Checkout</li>
              <li>Shiprocket Cargo</li>
            </ul>
          </div>

          {/* INCLUDE TABS */}
          <div>
            <h4 className="text-white font-medium mb-4">Include Tabs</h4>
            <ul className="space-y-2 text-sm">
              <li>Company</li>
              <li>Services</li>
              <li>Integrations</li>
              <li>Resources</li>
              <li>Support</li>
              <li>Contact Info</li>
              <li>Social Media</li>
              <li>Legal (Privacy, T&C)</li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h4 className="text-white font-medium mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>Shipping Rate Calculator</li>
              <li>Volumetric Weight Calculator</li>
              <li>Free eCommerce Tools</li>
              <li>Knowledge Base</li>
              <li>Coupons</li>
              <li>FAQs</li>
              <li>Developers</li>
              <li>Blog</li>
              <li>Web Stories</li>
            </ul>
          </div>

          {/* PARTNER */}
          <div>
            <h4 className="text-white font-medium mb-4">Partner</h4>
            <ul className="space-y-2 text-sm">
              <li>Carrier</li>
              <li>Technology</li>
              <li>Become a Partner</li>
            </ul>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-700 mt-12"></div>

        {/* BOTTOM */}
        <div className="text-center text-sm py-6 text-gray-400">
          ©2025 Swayamship. All rights reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
