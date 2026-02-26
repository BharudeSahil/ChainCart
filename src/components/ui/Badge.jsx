const Badge = ({ count, className = '' }) => {
    if (!count || count <= 0) return null;
    return (
        <span
            className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-semibold rounded-full bg-blue-500 text-white ${className}`}
        >
            {count > 99 ? '99+' : count}
        </span>
    );
};

export default Badge;
