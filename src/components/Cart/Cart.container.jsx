import { useSelector, useDispatch } from "react-redux";
import { CartUI } from "./Cart.ui";
import { increaseQty, decreaseQty, removeFromCart, } from "../../features/cart/cartSlice";
import { selectTotalItems, selectTotalPrice, } from "../../features/cart/cartSelectors";


function CartContainer() {
    const cartItems = useSelector((state) => state.cart.items);
    const products = useSelector(
        (state) => state.products.products
    );

    const totalItems = useSelector(selectTotalItems);
    const totalPrice = useSelector(selectTotalPrice);

    const dispatch = useDispatch();

    // Join cart + product data
    const items = cartItems.map((item) => {
        const product = products.find(
            (p) => p.id === item.productId
        );

        return {
            ...item,
            name: product.name,
            price: product.price,
        };
    });

    return (
        <CartUI
            items={items}
            totalItems={totalItems}
            totalPrice={totalPrice}
            onIncrease={(id) => dispatch(increaseQty(id))}
            onDecrease={(id) => dispatch(decreaseQty(id))}
            onRemove={(id) => dispatch(removeFromCart(id))}
        />
    );
}

export default CartContainer;
