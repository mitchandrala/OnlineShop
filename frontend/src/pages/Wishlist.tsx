import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import type { CartItemType, UserWishlistType } from "../Type/types";
import { Button, Image } from "@mantine/core";
import { Link } from "react-router-dom";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { FaArrowLeft } from "react-icons/fa";
import { addToCart } from "../redux/slices/cartSlice";
import { clearWishlist, removeFromWishlist } from "../redux/slices/wishlistSlice";
import { BsCheckCircleFill } from "react-icons/bs";
import ROUTES from "../api/routes";
import { useAppDispatch, useAppSelector } from "../redux/hooks/hooks";

const Wishlist = () => {
    const dispatch = useAppDispatch();
    const { user } = useAppSelector((state) => state.auth);
    if (!user) {
        return null;
    }
    const userWishlist: UserWishlistType | null = useAppSelector((state)=>{
        return user?.email ? state.whishlist.wishlists[user?.email]: null;
    });
    const items:CartItemType[] = userWishlist?.items || [];
    const columnHelper = createColumnHelper<CartItemType>();

    const columns = [
    columnHelper.display({
        id: "removeItem",
        header: "",
        cell: ({row}) => (
            <div className="flex items-center justify-center">
            <div className="w-12">
                    <IoIosCloseCircleOutline className="flex h-8 w-8 ml-6 hover:cursor-pointer hover:text-red-500 rounded-full items-center text-center justify-center" size={35}
                    onClick={()=> dispatch(removeFromWishlist({email: user.email, productId: row.original.id}))}
                    />
            </div>
            </div>
        ),
    }),
    columnHelper.accessor("image", {
      header: "Product",
      cell: (info) => (
        <div className="flex justify-center">
        <div className='w-20 h-20  rounded-md flex justify-center items-center'>
          <Image h={50} w="auto" fit="contain" src={info.getValue()} className=""/>
        </div>
       </div>
      ),
    }),

    columnHelper.accessor("title", {
      header: "Name",
      cell: (info) => <div className=" flex justify-start w-70">
        <Link to={ROUTES.SINGLE_PRODUCT(Number(info.row.original.id))} className="hover:text-blue-700 hover:underline">{info.getValue()}</Link>
      </div>
    }),

    columnHelper.display({
        id: "status",
        header: 'Status',
        cell: () => (
            <div className="flex justify-center items-center">
                <div className="w-full  text-md text-green-600 flex items-center gap-2"><BsCheckCircleFill size={17}/><div className='text-center pb-1'>In Stock</div></div>
            </div>
        ),
    }),

    columnHelper.accessor("price", {
      header: "Price",
      cell: (info) => <div className="text-center flex justify-center">${info.getValue()}</div>,
    }),

    columnHelper.display({
      id: "action",
      header: "Action",
      cell: ({ row }) => (
        <div className="text-center flex justify-center">
            <Button onClick={()=> dispatch(addToCart({email: user.email, product: row.original}))}>Add to Cart</Button>
        </div>
      ),
    }),
  ];

    const table = useReactTable({
        data: items,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });


  return (
    // <div>
    //   Wishlist page
    // </div>
    <>
       <div className="bg-[#f3f4f6] pt-5">
           {items?.length !== 0 ? <>
           <div className="ml-47 pb-5 pt-5 flex justify-between bg-[#f3f4f6]">
             <div className=" text-xl  font-semibold">Your Wishlist</div>
             <div className="text-md hover:cursor-pointer mr-40 text-blue-700" onClick={()=> dispatch(clearWishlist(user.email))}>Clear Wishlist</div>
           </div>
           <div className="pb-10 flex items-center px-40 ">
           <table className="w-300 bg-white rounded-2xl">
             <thead>
               {table.getHeaderGroups().map((headerGroup) => (
                 <tr key={headerGroup.id} className="">
                   {headerGroup.headers.map((header) => (
                     <th key={header.id} className=" py-6">
                       {flexRender(
                         header.column.columnDef.header,
                         header.getContext()
                       )}
                     </th>
                   ))}
                 </tr>
               ))}
             </thead>
       
             <tbody>
               {table.getRowModel().rows.map((row) => (
                 <tr key={row.id} className="border-t border-borderColor">
                   {row.getVisibleCells().map((cell) => (
                     <td key={cell.id} className=" p-3">
                       {flexRender(
                         cell.column.columnDef.cell,
                         cell.getContext()
                       )}
                     </td>
                   ))}
                 </tr>
               ))}
             </tbody>
           </table>
           </div>
           
           </> : <>
           <div className="flex h-130 w-full flex-col justify-center items-center gap-10">
             <div className="text-4xl">Wishlist is empty</div>
             <div className="">
               <Link to={ROUTES.PRODUCTS}><Button radius={"md"} size={"md"}className="" leftSection={<FaArrowLeft />}>Back to Shopping</Button></Link>
             </div>
           </div>
           </>
           }
        </div>
    
    </> 
    
  )
}

export default Wishlist
