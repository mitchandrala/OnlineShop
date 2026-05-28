import { useEffect, } from "react"
import { FaRegHeart } from "react-icons/fa";
import type { ProductType, UserWishlistType, CartItemType } from "../Type/types";
import { fetchProducts } from "../redux/slices/productSlice";
import { Button, Card, Image, Select, TextInput } from "@mantine/core";
import { Link } from "react-router-dom";
import { IoMdHeart } from "react-icons/io";
import { addToCart } from "../redux/slices/cartSlice";
import { RiArrowDropDownLine } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";
import { toggleWishlist } from "../redux/slices/wishlistSlice";
import ROUTES from "../api/routes";
import { useAppDispatch, useAppSelector } from "../redux/hooks/hooks";

const AllProduct = () => {
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.auth.user);
    if (!user) {
      return null;
    }

    const userWishlist: UserWishlistType | null = useAppSelector((state)=>{
      return user?.email ? state.whishlist.wishlists[user?.email]: null;
    });
    const items:CartItemType[] = userWishlist?.items || [];
    const {products,loading,error} = useAppSelector((state)=> state.products);

    const checkWishlist = (id: number): boolean => {
      const findItem = items.find((item)=> item.id === id)
      if(findItem){
         return true;
      }
      return false;
    }

    useEffect(() => {
      if(products.length === 0){
        !products.length
          dispatch(fetchProducts()); 
      }
    }, [dispatch, products.length]);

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
            <Link to={ROUTES.SINGLE_PRODUCT(item.id)}><Image h={170} w="auto" fit="contain" src={item.image} className=""/></Link>
          </div>
            <div className="w-full">{item.title.length > 30 ? `${item.title.slice(0, 28)}...` : item.title}</div>
            <div className="w-full">${item.price} </div>
            
            <div className="w-full flex gap-12 mt-1 items-center">
              <Button className="" onClick={()=> dispatch(addToCart({email: user?.email, product: item}))}>Add to Cart</Button>
              <div className="bg-productBackground rounded-4xl shadow w-10 h-10 flex items-center justify-center hover:cursor-pointer pt-1" onClick={()=> dispatch(toggleWishlist({email: user?.email, product: item}))}>
                {!checkWishlist(item.id) ? <FaRegHeart className="cursor-pointer " size={20} />:<IoMdHeart className="text-red-500" size={25} />}
              </div>
           </div>
        </Card>
      ))}
      </div>
    </div>
    </>
  )
}

export default AllProduct







