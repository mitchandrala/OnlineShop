import { useEffect, useMemo, useState} from "react"
// import type { FormEvent } from "react";
import type React from "react";
import { FaRegHeart } from "react-icons/fa";
import type { ProductType, UserWishlistType, CartItemType } from "../Type/types";
import { fetchProducts } from "../redux/slices/productSlice";
import { Button, Card, Image, Select, TextInput } from "@mantine/core";
import { Link, useLocation,useSearchParams} from "react-router-dom";
import { IoMdHeart } from "react-icons/io";
import { addToCart } from "../redux/slices/cartSlice";
import { RiArrowDropDownLine } from "react-icons/ri";
import { CiSearch } from "react-icons/ci";
import { toggleWishlist } from "../redux/slices/wishlistSlice";
import ROUTES from "../api/routes";
import { useAppDispatch, useAppSelector } from "../redux/hooks/hooks";

const AllProduct = () => {
    const dispatch = useAppDispatch();
    const location = useLocation();
    const [searchInput, setSearchInput] = useState("");
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get("q") || "";
    const category = searchParams.get("category") || "";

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

    const handleFormSearch = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if(searchInput.trim()){
        searchParams.set("q", searchInput);
      } else {
        searchParams.delete("q");
      }
      setSearchParams(searchParams);
    }

    const categoryHandleChange = (value: string | null) => {
      if(value) {
        searchParams.set("category", value);
      } else {
        searchParams.delete("category");
      }
      setSearchParams(searchParams);
    };
    // console.log(products);

    const searchHandleChange = (value: string) => {
      // if(!value) return;
      setSearchInput(value);
      
      if(!value.trim()){
        searchParams.delete("q");
        setSearchParams(searchParams);
      }
    };

    
    const filteredProducts = useMemo(()=> {
      return products.filter((product)=> {
        const matchCategory = category ? product.category === category : true;
        // console.log(matchCategory);
        const matchSearch = product.title.toLowerCase().includes(search.toLowerCase());
        return matchCategory && matchSearch;
      })
    },[products,category, search])

    useEffect(() => {
      if(products.length === 0){
          dispatch(fetchProducts()); 
      }
    }, [dispatch, products.length]);

    useEffect(() => {
      setSearchInput(search);
    }, [search]);

    useEffect(() => {
      const url = location.pathname +  location.search ;
      localStorage.setItem("lastProductPage",url);
    }, [location]);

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
        value={category || ""}
        data={[{value: "", label: "All products"},{value: "electronics", label: "Electronic"}, {value: "jewelery", label: 'Jewelery'}, {value: "men's clothing", label: "Men's cloth"}, {value: "women's clothing", label: "Women's cloth"}]}
        withCheckIcon={false}
        onChange={(value)=> categoryHandleChange(value)}
        rightSection={<RiArrowDropDownLine type="button" className="h-60 w-50 cursor-pointer"/>}
        />
      </div>
    
    <div> 
      <form onSubmit={handleFormSearch}>             
        <TextInput
         value={searchInput} 
         onChange={(e)=> searchHandleChange(e.target.value)} 
         size="md" className="w-90" radius={30} type="text" placeholder="Search product" 
         rightSection={<CiSearch size={20} className="mr-3"/>}/>
      </form>  
    </div>
    
    </div>
    <div className="text-2xl font-semibold ml-43 pb-7 mx-10 mt-5">{ category ? category.charAt(0).toUpperCase() + category.slice(1) + " Product" : "All Product"}</div>
     <div className="flex flex-wrap gap-5  mb-20 mx-10 justify-center">
     {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-20 mx-20"> */}
      {filteredProducts.length > 0 ? (filteredProducts.map((item: ProductType) => (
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
      ))) : (
        <h1 className="text-xl font-semibold h-60 pt-30">No Product Found</h1>
      )}
      </div>
    </div>
    </>
  )
}

export default AllProduct










