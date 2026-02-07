function ProductListUI({ products, onAdd }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
                <div
                    key={product.id}
                    className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col"
                >
                    <div className="h-40 bg-gray-200 rounded mb-3 flex items-center justify-center">
                        <span className="text-gray-500">Image</span>
                    </div>

                    <h3 className="font-semibold text-lg">
                        {product.name}
                    </h3>

                    <p className="text-gray-600 mb-4">
                        ₹{product.price}
                    </p>

                    <button
                        onClick={() => onAdd(product.id)}
                        className="mt-auto bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 rounded"
                    >
                        Add to Cart
                    </button>
                </div>
            ))}
        </div>
    );
}

export default ProductListUI;
