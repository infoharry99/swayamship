import logo from "../../assets/logo2.png";
const Header = ({ onSignup }) => {
  return (
    <header className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between font-poppins">
      {/* LOGO IMAGE */}
      <div className="flex items-center">
        <img
          src={logo}
          alt="SwayamShip Logo"
          className="h-8 w-auto object-contain"
        />
      </div>

      {/* NAV */}
      <nav className="hidden md:flex gap-8 text-[16px] font-normal leading-none text-black">
        <a href="/">Home</a>
        <a href="#">About Us</a>
        <a href="#">Services</a>
        <a href="#">Contact Us</a>
      </nav>

      {/* ACTION BUTTONS */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 text-sm sm:text-[16px] font-normal">
        <button className="w-full sm:w-auto px-5 py-2 border border-primary rounded-md">
          Login
        </button>

        <button
          onClick={onSignup}
          className="w-full sm:w-auto px-5 py-2 bg-primary text-white rounded-md hover:bg-orange-600 transition"
        >
          Sign Up
        </button>
      </div>
    </header>
  );
};

export default Header;
