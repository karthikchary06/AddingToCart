export function CartUI({
    items,
    totalItems,
    totalPrice,
    onIncrease,
    onDecrease,
    onRemove,
}) {
    return (
        <div className="p-4 max-w-md mx-auto bg-gray-50 rounded-lg">
            {items.map((item) => (
                <div key={item.productId} className="flex items-center gap-3 p-3 bg-white rounded mb-2 border">
                    <button
                        onClick={() => onDecrease(item.productId)}
                        disabled={item.quantity === 1}
                        className="w-8 h-8 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300"
                    >
                        −
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button
                        onClick={() => onIncrease(item.productId)}
                        className="w-8 h-8 bg-green-500 text-white rounded hover:bg-green-600"
                    >
                        +
                    </button>
                    <button
                        onClick={() => onRemove(item.productId)}
                        className="ml-auto text-red-500 hover:text-red-700"
                    >
                        ❌
                    </button>
                </div>
            ))}
            <div className="mt-4 pt-3 border-t">
                <p>Total Items: {totalItems}</p>
                <p className="text-xl font-bold mt-1">₹{totalPrice}</p>
            </div>
        </div>
    );
}
