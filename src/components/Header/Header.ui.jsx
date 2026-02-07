function HeaderUI({ cartCount }) {
    return (
        <header className="bg-blue-600 text-white px-6 py-4 shadow-sm">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                <h1 className="text-2xl font-bold">Flipkart</h1>

                <input
                    type="text"
                    placeholder="Search products, brands and more"
                    className="w-64 px-4 py-2 bg-white text-black rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                />

                <div className="relative flex items-center gap-2">
                    <span className="text-xl cursor-pointer hover:scale-110 transition-transform">🛒</span>
                    {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full shadow-lg">
                            {cartCount}
                        </span>
                    )}
                </div>
            </div>
        </header>
    );
}

export default HeaderUI;
