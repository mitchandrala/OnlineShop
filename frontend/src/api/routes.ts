const ROUTES = {
    HOME: "/",

    PRODUCTS: "/products",
    PRODUCT_DETAIL: "/product/:id",
    SINGLE_PRODUCT: (id: number) => `/product/${id}`,

    LOGIN: "/login",
    SIGNUP: "/signup",
    FORGOT_PASSWORD: "/forgot-password",
    RESET_PASSWORD: "/reset-password",

    CONTACT: "/contact",
    // POPULAR: "/popular",
    PAGE_NOT_FOUND: "*",

    CART: "/cart",
    WISHLIST: "/wishlist",
    TOP_POPULAR: "/top-popular",
}

export default ROUTES;



