// import React from 'react'
// import { CiLocationOn } from "react-icons/ci";
import { IoLocationSharp } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import type { RootState } from "../Type/types";
import { useSelector } from "react-redux";

const Footer = () => {
    const {user} = useSelector((state: RootState)=> state.auth);
  return (
    <>    
       { user && <><div className="w-full h-70  p-10  border-t border-borderColor">
            <div className="flex flex-cols gap-10 justify-center">
                <div className="w-[20%] ">
                    <div className="text-2xl font-bold mb-4">Help & Support</div>
                    <div className="flex items-center mb-1"><IoLocationSharp size={20} className="inline-block mr-6 text-blue-900 font-bold" />Ahmedabad</div>
                    <div className="flex items-center mb-1"><FaPhoneAlt size={18} className="inline-block mr-6 text-blue-900" />+91 12345 64780</div>
                    <div className="flex items-center mb-2"><MdEmail size={20} className="inline-block mr-6 text-blue-900" />help@example.com</div>
                    <div className="flex gap-3 text-xl  -pl-10  py-3"><FaFacebookSquare className="hover:cursor-pointer hover:text-blue-900"/><FaSquareInstagram className="hover:cursor-pointer hover:text-blue-900"/><FaLinkedin className="hover:cursor-pointer hover:text-blue-900"/></div>
                </div>
                <div className="w-[20%]">
                    <div className="text-2xl font-bold mb-4">Account</div>
                    <div className="mb-1">Login / Register</div>
                    <div className="mb-1">Cart</div>
                    <div className="mb-1">Wishlist</div>
                    <div className="mb-1">Shop</div>
                </div>
                <div className="w-[20%]">
                    <div className="text-2xl font-bold mb-4">Quick link</div>
                    <div className="mb-1">Privacy Polocy</div>
                    <div className="mb-1">Refund Policy</div>
                    <div className="mb-1">Terms of Use</div>
                    <div className="mb-1">Contact</div>
                </div>
            </div>
            <div className="text-center mt-10 mb-6 h-10">&copy;2026. All right reserved by onlineShop</div>
        </div>
        </>} 
    </>

  )
}

export default Footer
