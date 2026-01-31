import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, User, ShoppingBag, CreditCard } from 'lucide-react';

const WorkflowModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const steps = [
        {
            icon: Search,
            title: "1. Discover & Awe",
            desc: "Explore the 'Luxe' aesthetic. Toggle 'Sketch Mode' on any item with the Pen icon to see the designer's touch."
        },
        {
            icon: User,
            title: "2. Authenticate",
            desc: "Log in as Sarah, Michael, or Isabella to unlock specific wallets and inventories."
        },
        {
            icon: ShoppingBag,
            title: "3. Curate Cart",
            desc: "Add 'Verified' premium items. Watch your bag pulse. Manage items with smooth animations."
        },
        {
            icon: CreditCard,
            title: "4. Checkout",
            desc: "Experience the streamlined payment flow and celebrate your new wardrobe."
        }
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden"
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-rose-500 to-amber-600 p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
                    >
                        <X className="w-5 h-5 text-white" />
                    </button>
                    <h2 className="text-3xl font-serif font-bold mb-2">The Luxe Experience</h2>
                    <p className="text-white/90">How to navigate 99Dresses like a pro.</p>
                </div>

                {/* Steps */}
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <div key={index} className="relative group">
                            <div className="absolute -inset-2 bg-gradient-to-r from-rose-100 to-amber-100 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative p-4 bg-white border border-gray-100 rounded-xl hover:border-rose-200 transition-colors h-full flex flex-col items-center text-center">
                                <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center mb-4 text-rose-600 group-hover:scale-110 transition-transform duration-300">
                                    <step.icon className="w-6 h-6" />
                                </div>
                                <h3 className="font-serif font-bold text-lg mb-2 text-gray-800">{step.title}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-6 bg-gray-50 flex justify-center border-t border-gray-100">
                    <button
                        onClick={onClose}
                        className="btn-primary shadow-lg hover:shadow-xl px-12"
                    >
                        Start Exploring
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default WorkflowModal;
