const EmptyState = ({ icon, heading, subtext, action }) => {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            {icon && (
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6 text-gray-400">
                    {icon}
                </div>
            )}
            {heading && (
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{heading}</h3>
            )}
            {subtext && (
                <p className="text-sm text-gray-500 max-w-sm mb-6">{subtext}</p>
            )}
            {action && <div>{action}</div>}
        </div>
    );
};

export default EmptyState;
