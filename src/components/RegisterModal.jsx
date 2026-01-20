const RegisterModal = ({ open, onClose }) => {
  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/20 z-40 transition-opacity ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* FLOATING CARD */}
      <div
        className={`fixed z-50 right-6 top-1/2 -translate-y-1/2
        w-[360px] sm:w-[380px] bg-[#FFF3E6]
        rounded-xl shadow-2xl
        transition-all duration-300
        ${open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
      >
        {/* HEADER */}
        <div className="bg-primary text-white text-center py-3 rounded-t-xl font-semibold">
          Register for Free
        </div>

        {/* BODY */}
        <div className="p-5 space-y-3 text-sm">
          {/* SELLER TYPE */}
          <div className="flex gap-2">
            <button className="flex-1 bg-primary text-white py-1.5 rounded text-xs">
              B2B Seller
            </button>
            <button className="flex-1 border py-1.5 rounded text-xs bg-white">
              B2C Seller
            </button>
          </div>

          <select className="w-full border rounded px-2 py-1.5 text-xs bg-white">
            <option>What best describe you?</option>
          </select>

          <div className="grid grid-cols-2 gap-2">
            <input
              className="border rounded px-2 py-1.5 text-xs"
              placeholder="Name"
            />
            <input
              className="border rounded px-2 py-1.5 text-xs"
              placeholder="Last Name"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              className="border rounded px-2 py-1.5 text-xs"
              placeholder="Company Name"
            />
            <input
              className="border rounded px-2 py-1.5 text-xs"
              placeholder="Phone Number"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <select className="border rounded px-2 py-1.5 text-xs bg-white">
              <option>Your monthly shipments?</option>
            </select>
            <select className="border rounded px-2 py-1.5 text-xs bg-white">
              <option>State</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              className="border rounded px-2 py-1.5 text-xs"
              placeholder="Email"
            />
            <input
              type="password"
              className="border rounded px-2 py-1.5 text-xs"
              placeholder="Password"
            />
          </div>

          <label className="flex items-start gap-2 text-[10px] text-gray-600">
            <input type="checkbox" className="mt-0.5" />
            By clicking Sign up for Free, you agree to ship’s Terms Of Service
            and Privacy Policy.
          </label>

          <button className="w-full bg-black text-white py-2 rounded text-sm font-semibold">
            Register
          </button>

          <p className="text-center text-[11px]">
            Already a User?{" "}
            <span className="text-primary font-semibold">Login</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default RegisterModal;
