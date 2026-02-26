const Card = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100 p-5 ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
