import { memo, useCallback } from 'react';
import Button from '../../components/ui/Button';

/**
 * Individual product card. Wrapped with React.memo to prevent re-renders
 * on cart state changes. Uses useCallback for addToCart handler.
 */
const ProductCard = memo(({ product, onAddToCart }) => {
    const handleAdd = useCallback(() => {
        onAddToCart(product);
    }, [product, onAddToCart]);

    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100 flex flex-col overflow-hidden group">
            {/* Image */}
            <div className="relative h-52 bg-gray-50 flex items-center justify-center p-6 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-5 gap-3">
                <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug">
                    {product.title}
                </h3>

                <div className="mt-auto flex items-center justify-between gap-3">
                    <span className="text-xl font-bold text-blue-600">
                        ${product.price.toFixed(2)}
                    </span>
                    <Button size="sm" onClick={handleAdd}>
                        Add to Cart
                    </Button>
                </div>
            </div>
        </div>
    );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
