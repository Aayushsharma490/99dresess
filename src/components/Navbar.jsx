import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, PlusCircle, LogOut, BookOpen } from 'lucide-react';
import { useSwapStore } from '../stores/swapStore';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onShowWorkflow }) => {
    const navigate = useNavigate();
    const user = useSwapStore((state) => state.user);
    const cart = useSwapStore((state) => state.cart || []);
    const logout = useSwapStore((state) => state.logout);

    return (
        <nav className="sticky top-0 z-40 bg-white/60 backdrop-blur-lg border-b border-white/40 shadow-sm">
            <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">

                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center text-white font-bold text-lg font-serif">
                        99
                    </div>
                    <span className="font-bold text-xl tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-rose-600 to-amber-600 font-serif hidden md:block">
                        99Dresses
                    </span>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded ml-1 uppercase tracking-widest hidden md:block">
                        Luxe
                    </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    {/* Help/Guide Button */}
                    <button
                        onClick={onShowWorkflow}
                        className="p-2 text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors"
                        title="How it Works"
                    >
                        <BookOpen className="w-5 h-5" />
                    </button>

                    {/* Cart */}
                    <Link to="/cart" className="relative p-2 text-gray-600 hover:text-rose-600 transition-colors">
                        <ShoppingBag className={`w-6 h-6 ${cart.length > 0 ? 'fill-rose-100 text-rose-600' : ''}`} />
                        <AnimatePresence>
                            {cart.length > 0 && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                    className="absolute -top-1 -right-1 bg-gradient-to-r from-rose-500 to-amber-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-md"
                                >
                                    {cart.length}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </Link>

                    {/* User Profile */}
                    {user ? (
                        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                            <div className="hidden sm:block text-right">
                                <p className="text-sm font-bold text-gray-800">{user.name}</p>
                                <p className="text-xs text-rose-600 font-mono">${user.wallet.toFixed(2)}</p>
                            </div>
                            <Link to="/profile">
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    className="w-9 h-9 rounded-full border-2 border-white shadow-sm hover:border-rose-300 transition-colors object-cover"
                                />
                            </Link>
                            <Link to="/upload" className="btn-primary p-2 rounded-full !px-2 shadow-none scale-90">
                                <PlusCircle className="w-5 h-5" />
                            </Link>
                            <button onClick={logout} className="p-2 text-gray-400 hover:text-red-500">
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="text-sm font-bold text-gray-700 hover:text-rose-600 transition-colors">
                            Log In
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
