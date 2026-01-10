import React, { useEffect, useState } from "react";
import { translations } from "../Languages/translations.js";
import UserIcon from "../assets/imgs/Profile.jsx";
import WishListIcon from "../assets/imgs/WishList.jsx";


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const Language = translations[lang];

  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.documentElement.style.fontFamily =
      lang === "ar" ? "'Cairo', sans-serif" : "'Outfit', sans-serif";
  }, [lang]);

  return (
    <div>
      {/* NAVBAR */}
      <nav className="flex w-full items-center px-14 py-2 bg-[#7b3d31]">
        
        {/* Logo */}
        <div
          className={`w-[130px] h-[100px] bg-[url(https://codia-f2c.s3.us-west-1.amazonaws.com/image/2025-12-30/ByYuOs6qzh.png)] bg-cover bg-center ${
            lang === "ar" ? "ml-auto" : "mr-auto"
          }`}
        />

        {/* Desktop Navigation Links */}
        <ul className="hidden lg:flex flex-1 justify-center gap-18 list-none mx-4">
          <li className="text-[18px] font-medium text-[#f2c9a0] cursor-pointer">{Language.home}</li>
          <li className="text-[18px] font-medium text-[#F5F5F5] cursor-pointer">{Language.shop}</li>
          <li className="text-[18px] font-medium text-[#F5F5F5] cursor-pointer">{Language.collections}</li>
          <li className="text-[19px] font-medium text-[#F5F5F5] cursor-pointer">{Language.faq}</li>
          <li className="text-[19px] font-medium text-[#F5F5F5] cursor-pointer">{Language.policies}</li>
          <li className="text-[19px] font-medium text-[#F5F5F5] cursor-pointer">{Language.support}</li>
        </ul>

        {/* Desktop Icons */}
        <div className="hidden lg:flex gap-3 items-center text-[22px] text-[#F5F5F5]">
          
         {/* Wishlist */}
          <button title="Wishlist" className=" hover:text-[#F2C9A0] transition">
            <WishListIcon />
          </button>


          {/* User Icon (Login / Register) */}
          <button title="Login / Register" className="hover:text-[#F2C9A0] transition">
            <UserIcon />
          </button>

          {/* Language Switch */}
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="text-[18px] px-0 py-1 rounded font-semibold hover:text-[#F2C9A0]"
          >
            {lang === "en" ? "AR" : "EN"}
          </button>
        </div>

        {/* Mobile & iPad Icons */}
        <div
          className={`flex lg:hidden gap-4 items-center text-[22px] text-[#F5F5F5] ${
            lang === "ar" ? "ml-0 mr-auto" : "ml-auto mr-0"
          }`}
        >
        
        <button title="Wishlist"><WishListIcon /></button>
        <button title="User"><UserIcon /></button>

          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="text-[14px] px-3 py-1 rounded"
          >
            {lang === "en" ? "AR" : "EN"}
          </button>

          <button className="text-3xl" onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-[#7b3d31] px-8 py-6 flex flex-col gap-6">
          <span className="text-[20px] font-semibold text-[#f2c9a0]">{Language.home}</span>
          <span className="text-[20px] font-semibold text-[#F5F5F5]">{Language.shop}</span>
          <span className="text-[20px] font-semibold text-[#F5F5F5]">{Language.collections}</span>
          <span className="text-[20px] font-semibold text-[#F5F5F5]">{Language.faq}</span>
          <span className="text-[20px] font-semibold text-[#F5F5F5]">{Language.policies}</span>
          <span className="text-[20px] font-semibold text-[#F5F5F5]">{Language.support}</span>

          <hr className="border-white/30" />

          <div className="flex gap-6 text-[22px] text-[#F5F5F5]">
            <button title="Wishlist"><WishListIcon /></button>
        <button title="User"><UserIcon /></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
