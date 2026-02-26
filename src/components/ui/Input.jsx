const Input = ({ label, error, helperText, id, className = '', ...props }) => {
    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label htmlFor={id} className="text-xs font-medium text-gray-500">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={`w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-150 ${error ? 'border-red-400 focus:ring-red-500' : ''
                    } ${className}`}
                {...props}
            />
            {error && <p className="text-xs text-red-500">{error}</p>}
            {helperText && !error && <p className="text-xs text-gray-400">{helperText}</p>}
        </div>
    );
};

export default Input;
