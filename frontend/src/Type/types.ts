import type { store } from "../redux/store/store";

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

type RatingType  = {
    rate: number,
    count: number,
}

export type ProductsType<T extends "P" | "C"> =  {
    category: string,
    description: string,
    id: number,
    image: string,
    price: number,
    rating: RatingType,
    title: string,
    quantity: T extends "C" ? number : never,
}



export type ProductType = ProductsType<'P'>;
export type CartItemType  = ProductsType<"C">;

export type UserCartType  = {
   items: CartItemType[];
   totalPrice: number;
}

export type UserWishlistType = {
    items: CartItemType[];
}

export type UserType = {
    name:string,
    email: string,
    password: string,
}

export type LoginUserType = Pick<UserType, "email" | "password">;
export type RegisterUserType = UserType;
export type CurrentUserType = Omit<UserType, "password">;


// type LoginFormType<T extends "L" | "R"> = {
//   name: T extends "L" ? never : string;
//   email: string;
//   password: string;
// };

// type Test = LoginFormType<"L">
 
 







