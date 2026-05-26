import { createSlice,type PayloadAction  } from "@reduxjs/toolkit";
import type { CartItemType, ProductType, UserCartType} from "../../Type/types";

// interface CartState {
//   carts: {
//     [email: string]: {
//         items: CartItemType[],
//         totalPrice: number,
//     }
//   },
// };


interface CartState {
   carts: {
      [email: string]: UserCartType;
   };
}


const initialState: CartState = {
    carts: {},
}

const calculateTotalPrice = (items: CartItemType[]) => {
   return items.reduce((sum, item) => sum + item.price * item.quantity,0);
};

const cartSlice = createSlice({
    name: "cart",
    initialState: initialState,
    reducers:{
        addToCart(state, action: PayloadAction<{email: string; product: ProductType}>){
            const { email, product } = action.payload;
            if (!state.carts[email]) {
                state.carts[email] = {
                    items: [],
                    totalPrice: 0,
                };
            }
            const userCart = state.carts[email];
            if (!userCart) return;

            const existingItem = userCart.items.find(
                (item: CartItemType)=> item.id === product.id
            );
            if(existingItem){
                existingItem.quantity += 1;
            } else {
                userCart.items.push({ ...product, quantity: 1 });
            }
            userCart.totalPrice = calculateTotalPrice(userCart.items);
        },

        removeItemCart(state, action: PayloadAction<{email: string;id: number}>){
            const { email, id } = action.payload;
            const userCart = state.carts[email];
            userCart.items = userCart.items.filter(
                (item: CartItemType)=> item.id !== id
            );
            userCart.totalPrice = calculateTotalPrice(userCart.items);
        },

        updateQuantity(state, action: PayloadAction<{email: string; id: number; val: number}>){
            const {email, id, val } = action.payload;
            const userCart = state.carts[email];
            if (!userCart) return;

            const item = userCart.items.find((item: CartItemType) => item.id === id);
            if(item){
                item.quantity = val;
            }

            userCart.totalPrice = calculateTotalPrice(userCart.items);
        },
        incrementQuantity(state, action: PayloadAction<{email: string; id:number}>) {
            const { email, id } = action.payload;
            const userCart = state.carts[email];
            if (!userCart) return;

            const item = userCart.items.find((item: CartItemType) => item.id === id);
            if (item) {
                item.quantity += 1;
            }
            userCart.totalPrice = calculateTotalPrice(userCart.items);
        },
        decrementQuantity(state, action: PayloadAction<{email: string; id:number}>) {
            const { email, id } = action.payload;
            const userCart = state.carts[email];
            if (!userCart) return;

            const item = userCart.items.find((item: CartItemType) => item.id === id);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
            userCart.totalPrice = calculateTotalPrice(userCart.items);
        },
        clearCart(state, action: PayloadAction<string>) {
            const email = action.payload;
             if (state.carts[email]) {
                state.carts[email] = {
                    items: [],
                    totalPrice: 0,
                };
            }
        }
    }
});

export default cartSlice.reducer;
export const {incrementQuantity,decrementQuantity,addToCart, removeItemCart, updateQuantity,clearCart} = cartSlice.actions;







