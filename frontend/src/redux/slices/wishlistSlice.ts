import { createSlice,type PayloadAction  } from "@reduxjs/toolkit";
import type { ProductType, UserWishlistType } from "../../Type/types";
// import { el } from "zod/v4/locales";

interface WishlistState {
   wishlists: {
      [email: string]: UserWishlistType;
   };
}

const initialState: WishlistState = {
    wishlists: {},
}


const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: initialState,
    reducers: {
        toggleWishlist(state, action: PayloadAction<{email: string; product: ProductType}>){
            const {email, product} = action.payload;

            if (!state.wishlists[email]) {
                state.wishlists[email] = {
                    items: [],
                };
            }

            const userWishlist = state.wishlists[email];
            if (!userWishlist) return;

            const existingItem = userWishlist.items.find((item) => item.id === product.id);

            if(existingItem){
                userWishlist.items = userWishlist.items.filter((item)=> item.id !== product.id);
            } else {
                userWishlist.items.push(product);
            }
        },

        removeFromWishlist(state, action: PayloadAction<{email: string; productId: number}>){
            const {email, productId} = action.payload;

            const userWishlist = state.wishlists[email];
            if (!userWishlist) return;

            userWishlist.items = userWishlist.items.filter((item)=> item.id !== productId);
        },

        clearWishlist(state, action: PayloadAction<string>){
            const email = action.payload;
            const userWishlist = state.wishlists[email];
            if (userWishlist) {
                userWishlist.items =[];
            };
            
        }
    },

})

export default wishlistSlice.reducer;
export const {toggleWishlist,removeFromWishlist,clearWishlist} = wishlistSlice.actions;



