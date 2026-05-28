// import { useSelector,useDispatch } from "react-redux"
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import { FaArrowLeft } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import type { CartItemType, UserCartType } from "../Type/types";
import { Button, Image } from "@mantine/core";
import { clearCart, decrementQuantity, incrementQuantity, removeItemCart } from "../redux/slices/cartSlice";
import { IoIosAdd } from "react-icons/io";
import { FiMinus } from "react-icons/fi";
import { Link } from "react-router-dom";
import ROUTES from "../api/routes";
import { useAppDispatch, useAppSelector } from "../redux/hooks/hooks";

const Cart = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  if (!user) {
    return null;
  }

  const userCart: UserCartType | null = useAppSelector((state)=>{
    return user?.email ? state.cart.carts[user?.email]: null;
  });

  const items:CartItemType[] = userCart?.items || [];
  const totalPrice: number = userCart?.totalPrice || 0;

  const columnHelper = createColumnHelper<CartItemType>();

  const columns = [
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

    columnHelper.accessor("price", {
      header: "Price",
      cell: (info) => <div className="text-center flex justify-center">${info.getValue()}</div>,
    }),

    columnHelper.accessor("quantity", {
      header: "Quantity",
      cell: ({ row }) => (
        <div className="flex gap-3 items-center justify-center">
          <div className=''>
            <Button variant='outline' radius={20} onClick={()=> dispatch(decrementQuantity({email: user.email, id: row.original.id}))} disabled={row.original.quantity === 1}><FiMinus /></Button>
          </div>
          <span>{row.original.quantity}</span>
          <div className=''>
            <Button className='bg-white border-red-500' variant='outline'  radius={20} onClick={()=> dispatch(incrementQuantity({email: user.email, id: row.original.id}))}><IoIosAdd size={20} className=""/></Button>
          </div>
        </div>
      ),
    }),

    columnHelper.display({
      id: "subtotal",
      header: "Sub Total",
      cell: ({ row }) =>
        <div className="text-center">${(row.original.price * row.original.quantity).toFixed(2)}</div>,
    }),

    columnHelper.display({
      id: "action",
      header: "Action",
      cell: ({ row }) => (
        <div className="text-center flex justify-center">
        <div className="flex h-10 w-10 bg-borderColor hover:cursor-pointer hover:bg-red-200 hover:text-red-500 rounded-full items-center text-center justify-center" 
          onClick={()=> dispatch(removeItemCart({email: user.email, id: row.original.id}))}>
            <MdDelete  size={25}/>
        </div>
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
    <>
    <div className="bg-[#f3f4f6] pt-5">
    {items?.length !== 0 ? <>
    <div className="ml-47 pb-5 pt-5 flex justify-between bg-[#f3f4f6]">
      <div className=" text-xl  font-semibold">Your Cart</div>
      <div className="text-md hover:cursor-pointer mr-40 text-blue-700" onClick={()=> dispatch(clearCart(user!.email))}>Clear Cart</div>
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
    <div className="w-full h-60">
    <div className="w-80 mt-1 flex flex-col h-45 bg-white gap-3 rounded-2xl absolute right-40">
      <div className="text-xl pl-4 pt-5 font-semibold">Order Summery</div>
      <div className="flex gap-1 justify-between border-t items-center border-borderColor px-4 py-2 ">
        <div className="text-lg">Total</div>
        <div>${totalPrice.toFixed(2)}</div>
      </div>
      <div className="border-t border-borderColor flex justify-center pt-3 px-5">
        <Button radius={"lg"} fullWidth>Proceed to Checkout</Button>
      </div>
    </div>
    </div>
    </> : <>
    <div className="flex h-130 w-full flex-col justify-center items-center gap-10">
      <div className="text-4xl">Cart is empty</div>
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

export default Cart









