const Header = () => {
    return (
        <header className="border-b border-gray-300 bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                <div className="flex items-center gap-2">
                    <div className="h-5 w-5 rounded-full bg-amber-500"></div>
                    <h1 className="text-3xl font-bold text-gray-800">FPT Aptech</h1>
                </div>

                <nav className="hidden items-center gap-8 text-sm text-gray-500 md:flex">
                    <a href="#">About Us</a>
                    <a href="#">Products</a>
                    <a href="#">Booking</a>
                    <a href="#">Locations</a>
                </nav>

                <div className="flex items-center gap-3">
                    <button className="rounded-md bg-amber-500 px-5 py-2 text-sm font-medium text-white">
                        Sign In
                    </button>
                    <button className="rounded-md border border-indigo-500 px-5 py-2 text-sm font-medium text-indigo-600">
                        Sign Up
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;