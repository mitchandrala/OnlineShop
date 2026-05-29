import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../slices/productSlice";
import cartReducer from "../slices/cartSlice"
import whishlistReucer from "../slices/wishlistSlice";
import authReducer from "../slices/authSlice"
import {persistReducer,persistStore} from "redux-persist";
import storage from "redux-persist/es/storage";


const authPersistConfig  = {
  key: "auth",
  storage,
  whitelist: ["user", "users", "resetEmail"],
};

const cartPersistConfig = {
  key: "cart",
  storage,
};

const wishlistPersistConfig = {
  key: "wishlist",
  storage,
}

const productPersistConfig = {
  key: "products",
  storage,
  whitelist: ["products"],
};

const persistAuthReducer = persistReducer(authPersistConfig,authReducer);
const persistProductReducer = persistReducer(productPersistConfig,productReducer);
const persistWishlistReducer = persistReducer(wishlistPersistConfig, whishlistReucer);
const persistCartReducer = persistReducer(cartPersistConfig,cartReducer);

export const store = configureStore({
  reducer: {
    auth: persistAuthReducer,
    products: persistProductReducer,
    whishlist:persistWishlistReducer,
    cart: persistCartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
        ],
      },
    }),
});

export const persistor = persistStore(store);






// import { configureStore } from "@reduxjs/toolkit";
// import productReducer from "../slices/productSlice";
// import cartReducer from "../slices/cartSlice"
// import authReducer from "../slices/authSlice"

// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
//     products: productReducer,
//     cart: cartReducer,
//   },
// });