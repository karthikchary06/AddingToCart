import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../../features/cart/cartSlice";
import ProductListUI from "./ProductList.ui";

function ProductListContainer() {
    const products = useSelector(
        (state) => state.products.products
    );

    const dispatch = useDispatch();

    const handleAddToCart = (productId) => {
        dispatch(addToCart(productId));
    };

    return (
        <ProductListUI
            products={products}
            onAdd={handleAddToCart}
        />
    );
}

export default ProductListContainer;
