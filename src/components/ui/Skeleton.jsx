const Skeleton = ({ className = '', count = 1 }) => {
    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className={`bg-gray-100 rounded-xl animate-pulse ${className}`}
                />
            ))}
        </>
    );
};

/**
 * Pre-built skeleton matching a ProductCard layout.
 */
export const ProductCardSkeleton = () => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3">
            <div className="bg-gray-100 rounded-xl animate-pulse h-48 w-full" />
            <div className="bg-gray-100 rounded-xl animate-pulse h-4 w-3/4" />
            <div className="bg-gray-100 rounded-xl animate-pulse h-4 w-1/2" />
            <div className="bg-gray-100 rounded-xl animate-pulse h-10 w-full mt-2" />
        </div>
    );
};

export default Skeleton;
