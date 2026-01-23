const RegisterModal = ({ open, onClose }) => {
  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* MODAL CARD */}
      <div
        className={`
          fixed z-50
          left-1/2 -translate-x-1/2
          lg:left-auto lg:translate-x-0 lg:right-6
          top-1/2 -translate-y-1/2
          
          w-[95%] sm:w-[400px]
          max-h-[90vh] overflow-y-auto
          
          bg-[#FFF3E6] rounded-xl shadow-2xl
          transition-all duration-300
          ${
            open
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 pointer-events-none"
          }
        `}
      >
        {/* HEADER */}
        <div className="bg-primary text-white text-center py-3 rounded-t-xl font-semibold">
          Register for Free
        </div>

        {/* BODY */}
        <div className="p-5 space-y-3 text-sm">
          {/* SELLER TYPE */}
          <div className="flex gap-2">
            <button className="flex-1 bg-primary text-white py-2 rounded text-xs">
              B2B Seller
            </button>
            <button className="flex-1 border py-2 rounded text-xs bg-white">
              B2C Seller
            </button>
          </div>

          <select className="w-full border rounded px-2 py-2 text-xs bg-white">
            <option>What best describe you?</option>
          </select>

          {/* NAME */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              className="border rounded px-2 py-2 text-xs"
              placeholder="Name"
            />
            <input
              className="border rounded px-2 py-2 text-xs"
              placeholder="Last Name"
            />
          </div>

          {/* COMPANY */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              className="border rounded px-2 py-2 text-xs"
              placeholder="Company Name"
            />
            <input
              className="border rounded px-2 py-2 text-xs"
              placeholder="Phone Number"
            />
          </div>

          {/* SELECTS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <select className="border rounded px-2 py-2 text-xs bg-white">
              <option>Your monthly shipments?</option>
            </select>
            <select className="border rounded px-2 py-2 text-xs bg-white">
              <option>State</option>
            </select>
          </div>

          {/* EMAIL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              className="border rounded px-2 py-2 text-xs"
              placeholder="Email"
            />
            <input
              type="password"
              className="border rounded px-2 py-2 text-xs"
              placeholder="Password"
            />
          </div>

          {/* TERMS */}
          <label className="flex items-start gap-2 text-[10px] text-gray-600">
            <input type="checkbox" className="mt-1" />
            By clicking Sign up for Free, you agree to ship’s Terms Of Service
            and Privacy Policy.
          </label>

          {/* CTA */}
          <button className="w-full bg-black text-white py-2.5 rounded text-sm font-semibold">
            Register
          </button>

          <p className="text-center text-[11px]">
            Already a User?{" "}
            <span className="text-primary font-semibold cursor-pointer">
              Login
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default RegisterModal;
