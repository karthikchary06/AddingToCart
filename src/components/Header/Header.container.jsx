import { useSelector } from "react-redux";
import { selectTotalItems } from "../../features/cart/cartSelectors";
import HeaderUI from "./Header.ui";

function HeaderContainer() {
    const cartCount = useSelector(selectTotalItems);

    return <HeaderUI cartCount={cartCount} />;
}

export default HeaderContainer;
