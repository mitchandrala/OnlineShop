import { useEffect, useState } from "react"
import { FaRegHeart } from "react-icons/fa";
import type { RootState, AppDispatch, ProductType } from "../Type/types";
import {useDispatch, useSelector} from "react-redux";
import { fetchProducts } from "../redux/slices/productSlice";
import { Button, Card, Image, Select, TextInput } from "@mantine/core";
import { Link } from "react-router-dom";
import { IoMdHeart } from "react-icons/io";
import { addToCart } from "../redux/slices/cartSlice";
import { RiArrowDropDownLine } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";

const AllProduct = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { user } = useSelector((state: RootState) => state.auth);
    if (!user) {
      return null;
    }
    const {products,loading,error} = useSelector((state: RootState)=> state.products);
    const [wishlist,setWishlist] = useState(false);

    const handleWishlist = () =>{
      if(wishlist === false){
        setWishlist(true);
      }
      else{
        setWishlist(false);
      }
    }
    // console.log(products);

    useEffect(() => {
        dispatch(fetchProducts());
        // console.log(products);
    }, [dispatch]);

    if (loading && products.length === 0) return <div className="flex justify-center items-center h-screen"><h1 className="text-2xl text-center">Loading...</h1></div>;

    if (error) return <h1>{error}</h1>;

  return (
    <>
    <div className="bg-[#f3f4f6]  py-7 ">
    
    <div className="flex gap-10 justify-center">
      <div className="w-60">    
        <Select
        size="md"
        radius={10}
        className=""               
        placeholder="All Categories"
        data={["Laptop & PC", 'Watches', "Mobile & Tablets", "Health & Sports", "Cloth", "Games & Videos"]}
        withCheckIcon={false}
        rightSection={<RiArrowDropDownLine className="h-60 w-50"/>}
        />
      </div>
    
    <div>              
      <TextInput size="md" className="w-90" radius={30} type="text" placeholder="Search product" rightSection={<CiSearch size={20} className="mr-3"/>}/>
    </div>
    
    </div>
    <div className="text-2xl font-semibold ml-43 pb-7 mx-10 mt-5">All Product</div>
     <div className="flex flex-wrap gap-5  mb-20 mx-10 justify-center">
      {products.map((item: ProductType) => (
        <Card key={item.id} withBorder shadow="lg" className="h-90 w-70 flex flex-col items-center gap-2">
          <div className="flex items-center justify-center w-30 h-50">
            <Link to={`/product/${item.id}` }><Image h={170} w="auto" fit="contain" src={item.image} className=""/></Link>
          </div>
          {/* <div className="flex gap-8 flex-row items-center justify-center"> */}
            {/* <div className="w-full">{item.title.slice(0,25)}.....</div> */}
            <div className="w-full">{item.title.length > 30 ? `${item.title.slice(0, 28)}...` : item.title}</div>
            <div className="w-full">${item.price} </div>
            
            <div className="w-full flex gap-12 mt-1 items-center">
              <Button className="" onClick={()=> dispatch(addToCart({email: user?.email, product: item}))}>Add to Cart</Button>
              <div className="bg-productBackground rounded-4xl shadow w-10 h-10 flex items-center justify-center hover:cursor-pointer pt-1" onClick={()=> handleWishlist()}>
                {wishlist===false ? <FaRegHeart className="cursor-pointer " size={20} />:<IoMdHeart className="text-red-500" size={25} />}
              </div>
           </div>
           {/* </div>  */}
        </Card>
      ))}
      </div>
    </div>
    </>
  )
}

export default AllProduct







