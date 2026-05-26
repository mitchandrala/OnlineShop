import { MdOutlineAccountCircle } from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import logo from "../assets/logo.png";
import { FaCartPlus } from "react-icons/fa";
import { Image, Indicator} from "@mantine/core"
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, CartItemType, RootState, UserCartType } from "../Type/types";
import {logout} from '../redux/slices/authSlice';

const Navbar = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { user } = useSelector((state: RootState) => state.auth);
    const userCart: UserCartType | null = useSelector((state: RootState)=>{
        return user?.email ? state.cart.carts[user?.email]: null;
    });
    const items: CartItemType[] = userCart?.items || [];

  return (
    <>
    <div className="w-full flex flex-col">
        <div className="w-full h-24 flex justify-between items-center  px-20 border-y border-borderColor">

            <div className="flex items-center gap-6">
                { user ? <Link className="flex gap-2 items-center" to="/"><Image src={logo} h={60}/><div className="hover:cursor-pointer text-2xl font-bold mr-5">OnlineShop</div></Link> : <div className="flex gap-2 items-center"><Image src={logo} h={60}/><div className=" text-2xl font-bold mr-5">OnlineShop</div></div>}
  
            </div>

            <div className="flex items-center justify-center gap-3 lg:w-70 sm:w-40">
                <div className="flex flex-cols items-center lg:w-45 sm:w-45 md:w-45">
                    <div className="w-10 mr-4"><MdOutlineAccountCircle className="h-9 w-9" /></div>
                    <div className="flex w-80 flex-col">
                        <div className="w-full h-7">{user ? `${user?.name}` : "Account"}</div>
                        {user ?<div className="w-full hover:text-blue-500 hover:cursor-pointer" onClick={()=> dispatch(logout())}>Logout</div>:<Link to="/login"><div className="w-full hover:text-blue-500 hover:cursor-pointer">Login / Register</div></Link> }
                    </div>
                </div>
                {user && <>
                {/* <div className="mr-5 hover:cursor-pointer">{ item.length > 0 ? <Indicator color="red" size={15} label={0} offset={4}><CiHeart className="h-8 w-8" /></Indicator> : <CiHeart className="h-8 w-8" /> }</div> */}
                <div className="mr-5 hover:cursor-pointer"><CiHeart className="h-8 w-8" /></div>
                <Link to="/cart"><div className=" hover:cursor-pointer">{ items?.length > 0 ?<Indicator color="red" size={15} label={userCart?.items?.length} offset={2}><FaCartPlus className="h-7 w-7"/></Indicator> : <FaCartPlus className="h-7 w-7"/>} </div></Link> </>}
            </div>

        </div>

        { user &&

        <div className="w-full flex justify-center h-16 items-center  px-20 border-b border-borderColor">
            <div className="flex gap-7 h-full items-center">
                <div className="cursor-pointer group relative h-full flex items-center   font-medium transition-colors duration-300">
                    <Link to="/popular"><span>Top Popular</span></Link>
                    <span className="absolute bottom-0 left-0 w-0 h-0.75 rounded-t-full bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </div>

                
                    <div className="cursor-pointer  group relative h-full flex items-center   font-medium transition-colors duration-300">
                        <Link to="/products"><span>Product</span></Link>
                        <span className="absolute bottom-0 left-0 w-0 h-0.75 rounded-t-full bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                    </div>
                

                <div className="cursor-pointer   group relative h-full flex items-center   font-medium transition-colors duration-300">
                    <Link to="/contact"><span>Contact</span></Link>
                    <span className="absolute bottom-0 left-0 w-0 h-0.75 rounded-t-full bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </div>

                <div className="cursor-pointer   group relative h-full flex items-center   font-medium transition-colors duration-300">
                    <Link to="/cart"><span>Cart</span></Link>
                    <span className="absolute bottom-0 left-0 w-0 h-0.75 rounded-t-full bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </div>
                
            </div>

            {/* <Indicator color="red" size={15} label={"new"} offset={2}><div className="cursor-pointer">Best Selling</div></Indicator> */}

        </div> }
    </div>
    </>
  )
}

export default Navbar


