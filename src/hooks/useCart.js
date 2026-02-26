import { useSelector, useDispatch } from 'react-redux';
import { useCallback, useMemo } from 'react';
import {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
} from '../features/cart/cartSlice';

/**
 * Custom hook wrapping cartSlice state and dispatchers.
 * Returns { items, total, totalItems, addItem, removeItem, updateQty, clear }
 */
const useCart = () => {
    const dispatch = useDispatch();
    const items = useSelector((state) => state.cart.items);

    const totalItems = useMemo(
        () => items.reduce((sum, item) => sum + item.quantity, 0),
        [items]
    );

    const total = useMemo(
        () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
        [items]
    );

    const addItem = useCallback(
        (product) => dispatch(addToCart(product)),
        [dispatch]
    );

    const removeItem = useCallback(
        (id) => dispatch(removeFromCart(id)),
        [dispatch]
    );

    const increase = useCallback(
        (id) => dispatch(increaseQuantity(id)),
        [dispatch]
    );

    const decrease = useCallback(
        (id) => dispatch(decreaseQuantity(id)),
        [dispatch]
    );

    const clear = useCallback(() => dispatch(clearCart()), [dispatch]);

    return {
        items,
        total,
        totalItems,
        addItem,
        removeItem,
        increase,
        decrease,
        clear,
    };
};

export default useCart;
