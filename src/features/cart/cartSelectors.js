export const selectCartItems = (state) =>
    state.cart.items;

export const selectTotalItems = (state) =>
    state.cart.items.reduce(
        (total, item) => total + item.quantity,
        0
    );

export const selectTotalPrice = (state) => {
    const products = state.products.products;
    const cartItems = state.cart.items;

    return cartItems.reduce((total, item) => {
        const product = products.find(
            (p) => p.id === item.productId
        );
        return total + product.price * item.quantity;
    }, 0);
};
