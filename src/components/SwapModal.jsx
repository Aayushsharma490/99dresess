import React from 'react';
import { X, CheckCircle } from 'lucide-react';

const SwapModal = ({ item, isOpen, onClose, onConfirm }) => {
    if (!isOpen || !item) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="relative w-full max-w-md glass rounded-3xl p-6 shadow-2xl animate-slide-in">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1 hover:bg-black/5 rounded-full transition-colors"
                >
                    <X className="w-6 h-6 text-gray-500" />
                </button>

                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-pink-600">
                        Swap Request
                    </h2>
                    <p className="text-gray-500 mt-2">You are offering to swap for</p>
                </div>

                <div className="flex items-center gap-4 bg-white/50 rounded-2xl p-4 mb-6 shadow-inner">
                    <img src={item.image} alt={item.title} className="w-20 h-20 rounded-xl object-cover shadow-md" />
                    <div className="text-left">
                        <h3 className="font-bold text-gray-800">{item.title}</h3>
                        <p className="text-sm text-rose-500 font-semibold">Value: ${item.aiPrice}</p>
                        <p className="text-xs text-gray-400 mt-1">Owner: {item.owner}</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={onClose}
                        className="py-3 px-4 rounded-xl font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => { onConfirm(); onClose(); }}
                        className="btn-primary flex items-center justify-center gap-2"
                    >
                        <CheckCircle className="w-5 h-5" />
                        Confirm Swap
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SwapModal;
