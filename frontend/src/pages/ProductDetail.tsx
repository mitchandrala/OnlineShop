import { useEffect} from 'react';
import { IoIosAdd, IoMdHeart } from "react-icons/io";
import { FiMinus } from "react-icons/fi";
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Button, Image, Rating } from '@mantine/core';
import type { RootState, AppDispatch, CartItemType, UserCartType, UserWishlistType} from "../Type/types";
import { fetchSingleProduct } from '../redux/slices/productSlice';
import { BsCheckCircleFill } from "react-icons/bs";
import { FaRegHeart } from 'react-icons/fa';
import { addToCart, decrementQuantity, incrementQuantity } from '../redux/slices/cartSlice';
import { toggleWishlist } from '../redux/slices/wishlistSlice';
import { useAppDispatch, useAppSelector } from '../redux/hooks/hooks';

const ProductDetail = () => {
    const {id} = useParams();
    const dispatch = useAppDispatch();
    const {product,loading,error} = useAppSelector((state)=> state.products);
    const { user } = useAppSelector((state) => state.auth);
    if (!user) {
        return null;
    }
    const userCart: UserCartType | null = useAppSelector((state)=>{
        return user?.email ? state.cart.carts[user?.email]: null;
    });
    const items: CartItemType[] = userCart?.items || [];
    const cartItem: CartItemType | undefined = items.find((item) => item.id === Number(product?.id))

    const userWishlist: UserWishlistType | null = useAppSelector((state)=>{
        return user?.email ? state.whishlist.wishlists[user?.email]: null;
    });
    const wishlistItems:CartItemType[] = userWishlist?.items || [];
    const wishlistItem: CartItemType | undefined = wishlistItems.find((item) => item.id === Number(product?.id))

    useEffect(() => {
        dispatch(fetchSingleProduct(Number(id)));
    }, [dispatch, id]);

    if (loading) return <div className="flex justify-center items-center h-screen"><h1 className="text-2xl text-center">Loading...</h1></div>;
    if (error) return <h1>{error}</h1>;
    if(!product) return <div>Product not found</div>

  return (
    <>
    <div className=' py-7 '>  
    <div className='text-2xl pb-6 ml-47 font-semibold'>Product Detail</div>
    <div className='w-200 flex flex-cols gap-7 ml-47 mb-10'>
        <div className='w-90 h-90 bg-productBackground rounded-md flex justify-center items-center'><Image h={300} w="auto" fit="contain" src={product.image} className=""/></div>
        <div className='w-150 flex flex-col  gap-2'>
            <div className='text-2xl w-full font-semibold'>{product.title}</div>
            <div className='pt-3 flex gap-3'><Rating size={'lg'} readOnly defaultValue={product.rating.rate}/> <div className='text-lg'>({product.rating.count} customer review)</div></div>
            <div className="w-full text-xl pt-1 pb-2">Price: ${product.price} </div>
            <div className="w-full text-md pb-5 text-green-600 flex items-center gap-2"><BsCheckCircleFill size={20}/><div className='text-center pb-1'>In Stock</div></div>
            <div className='flex pt-5 gap-5 items-center pb-5 border-borderColor  border-t'>
                <div className='flex items-center gap-5 pt-5'>
                    <div className=''><Button variant='outline' radius={20}onClick={()=> dispatch(decrementQuantity({email: user.email,id: Number(cartItem?.id)}))} disabled={cartItem?.quantity === 1}><FiMinus /></Button></div>
                    <div className='text-xl'>{cartItem?.quantity || 0}</div>
                    <div className=''><Button className='bg-white border-red-500' variant='outline'  radius={20} onClick={()=> dispatch(incrementQuantity({email: user.email,id: Number(cartItem?.id)}))}><IoIosAdd size={20} className=""/></Button></div>
                    
                </div>
                <Button onClick={()=> dispatch(addToCart({email: user.email, product: product}))} className='mt-5 ml-5'>Add to Cart</Button>
                {/* <div className="bg-productBackground rounded-4xl w-10 h-10 mt-5 ml-3 f3lex items-center justify-center hover:cursor-pointer"><FaRegHeart className="cursor-pointer" size={20} /></div> */}
                <div className="bg-productBackground rounded-4xl shadow w-10 mt-5 ml- h-10 flex items-center justify-center hover:cursor-pointer pt-1" onClick={()=> dispatch(toggleWishlist({email: user?.email, product: product}))}>
                    {!wishlistItem ? <FaRegHeart className="cursor-pointer " size={20} />:<IoMdHeart className="text-red-500" size={25} />}
                </div>
                
            </div>
        </div>

    </div>

    <div className='w-full ml-7 h-50'>
        <div className=' mx-40 pt-8'>
            <div className='text-xl mb-4 font-semibold'>Description</div>
            <div className='text-md'>{product.description}</div>
        </div>
    </div>
    </div>
    </>
  )
}

export default ProductDetail