import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import useCart from '../../hooks/useCart';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';

const Cart = () => {
    const { items, total, totalItems, increase, decrease, removeItem } = useCart();

    const shipping = useMemo(() => (items.length > 0 ? 5.99 : 0), [items]);
    const grandTotal = useMemo(() => total + shipping, [total, shipping]);

    if (items.length === 0) {
        return (
            <EmptyState
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                    </svg>
                }
                heading="Your cart is empty"
                subtext="Looks like you haven't added any products yet. Start browsing to find something you love!"
                action={
                    <Link to="/dashboard/products">
                        <Button>Browse Products</Button>
                    </Link>
                }
            />
        );
    }

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Shopping Cart</h2>
                <p className="text-sm text-gray-500 mt-1">{totalItems} item{totalItems !== 1 ? 's' : ''} in your cart</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Cart Items */}
                <div className="flex-1 flex flex-col gap-4">
                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5 flex gap-4 items-start hover:shadow-md transition-shadow duration-200"
                        >
                            {/* Thumbnail */}
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gray-50 flex-shrink-0 flex items-center justify-center p-2">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>

                            {/* Details */}
                            <div className="flex-1 min-w-0">
                                <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-gray-500 mb-3">
                                    ${item.price.toFixed(2)} each
                                </p>

                                {/* Quantity controls */}
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                                        <button
                                            onClick={() => decrease(item.id)}
                                            className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors duration-150"
                                        >
                                            −
                                        </button>
                                        <span className="px-3 py-1.5 text-sm font-semibold text-gray-900 bg-gray-50 min-w-[40px] text-center">
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() => increase(item.id)}
                                            className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors duration-150"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-xs text-red-500 hover:text-red-700 font-medium transition-colors duration-150"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>

                            {/* Subtotal */}
                            <div className="text-right flex-shrink-0">
                                <p className="text-lg font-bold text-blue-600">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:w-80">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 sticky top-24">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>

                        <div className="flex flex-col gap-3 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal ({totalItems} items)</span>
                                <span className="font-medium text-gray-900">${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Shipping</span>
                                <span className="font-medium text-gray-900">${shipping.toFixed(2)}</span>
                            </div>
                            <div className="border-t border-gray-100 pt-3 flex justify-between">
                                <span className="font-semibold text-gray-900">Total</span>
                                <span className="text-xl font-bold text-blue-600">${grandTotal.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
