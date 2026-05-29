// import React from 'react'
import { Card, Image } from '@mantine/core';
import { useAppDispatch, useAppSelector } from '../redux/hooks/hooks';
import type { ProductType } from '../Type/types';
import ROUTES from '../api/routes';
import { Link } from 'react-router-dom';
import { useEffect, useMemo } from 'react';
import { fetchProducts } from '../redux/slices/productSlice';

const TopPopular = () => {
    const dispatch = useAppDispatch();
    const {products,loading,error} = useAppSelector((state)=> state.products);
    
    useEffect(() => {
        if(products.length === 0){
            dispatch(fetchProducts()); 
        }
    }, [dispatch, products.length]);

    const topRatedProducts = useMemo(() => {
        return [...products].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 6);
    }, [products]);

    if (loading && products.length === 0) return <div className="flex justify-center items-center h-screen"><h1 className="text-2xl text-center">Loading...</h1></div>;
    if (error) return <h1>{error}</h1>;

  return (
    <div className='bg-[#f3f4f6]  py-7 '>
    <div className="text-2xl font-semibold ml-43 pb-7 mx-10 mt-5">Top Popular Products</div>
     <div className="flex flex-wrap gap-5  mb-20 mx-10 justify-center">
        {topRatedProducts.map((item: ProductType) => (
        <Card key={item.id} withBorder shadow="lg" className="h-80 w-70 flex flex-col items-center gap-2">
          <div className="flex items-center justify-center w-30 h-50">
            <Link to={ROUTES.SINGLE_PRODUCT(item.id)}><Image h={170} w="auto" fit="contain" src={item.image} className=""/></Link>
          </div>
            <div className="w-full">{item.title.length > 30 ? `${item.title.slice(0, 28)}...` : item.title}</div>
            <div className="w-full">${item.price} </div>
        </Card>
      ))}
      </div>
      
    </div>
  )
}

export default TopPopular
