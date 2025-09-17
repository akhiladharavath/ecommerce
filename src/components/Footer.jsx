import React from 'react'
import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { TiSocialPinterest } from "react-icons/ti";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const companyName = "Akhila Crochets";
  return (
    <div className="mt-30">
      <div className="flex justify-center gap-5">
        <CiFacebook className="w-8 h-8 text-[#9112BC]" />
        <FaInstagram className="w-8 h-8 text-[#9112BC]" />
        <TiSocialPinterest className="w-8 h-8 text-[#9112BC]" />
      </div>

      <p className='p-5 text-[#9112BC]'>
        &copy; {currentYear} {companyName}. All Rights Reserved.
      </p>
    </div>
  );
}

export default Footer
