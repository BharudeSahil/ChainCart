import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from './productsSlice';
import ProductCard from './ProductCard';
import { ProductCardSkeleton } from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import useCart from '../../hooks/useCart';

const Products = () => {
    const dispatch = useDispatch();
    const { items, status, error } = useSelector((state) => state.products);
    const { addItem } = useCart();

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchProducts());
        }
    }, [status, dispatch]);

    const handleAddToCart = useCallback(
        (product) => {
            addItem(product);
        },
        [addItem]
    );

    const handleRetry = () => {
        dispatch(fetchProducts());
    };

    // Loading state
    if (status === 'loading') {
        return (
            <div>
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">All Products</h2>
                    <p className="text-sm text-gray-500 mt-1">Browse our collection</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <ProductCardSkeleton key={i} />
                    ))}
                </div>
            </div>
        );
    }

    // Error state
    if (status === 'failed') {
        return (
            <EmptyState
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                    </svg>
                }
                heading="Failed to load products"
                subtext={error || 'Something went wrong while fetching products. Please try again.'}
                action={
                    <Button onClick={handleRetry}>Try Again</Button>
                }
            />
        );
    }

    // Empty state
    if (items.length === 0) {
        return (
            <EmptyState
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                    </svg>
                }
                heading="No products available"
                subtext="There are no products to display at this time."
            />
        );
    }

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">All Products</h2>
                <p className="text-sm text-gray-500 mt-1">
                    {items.length} products available
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {items.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={handleAddToCart}
                    />
                ))}
            </div>
        </div>
    );
};

export default Products;
