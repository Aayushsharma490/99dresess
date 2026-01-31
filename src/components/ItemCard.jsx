import React, { useState } from 'react';
import { Heart, RefreshCw, PenTool } from 'lucide-react';
import { useSwapStore } from '../stores/swapStore';
import { motion } from 'framer-motion';

const ItemCard = ({ item, onSwap }) => {
    const [sketchMode, setSketchMode] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className="glass-card group relative paper-texture"
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                    src={item.image}
                    alt={item.title}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/400x600?text=No+Image';
                    }}
                    className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 
            ${sketchMode ? 'sketch-filter scale-110' : ''}`}
                />

                {/* Verified Badge - simulating premium seller */}
                {item.likes > 50 && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full z-10">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[10px] font-bold text-white tracking-wider uppercase">Verified</span>
                    </div>
                )}

                {/* Sketch Toggle */}
                <button
                    onClick={(e) => { e.stopPropagation(); setSketchMode(!sketchMode); }}
                    className={`absolute top-3 left-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 shadow-lg z-10
            ${sketchMode ? 'bg-black text-white' : 'bg-white/80 text-gray-800 hover:bg-white'}`}
                    title="Toggle Sketch Mode"
                >
                    <PenTool className="w-4 h-4" />
                </button>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-2">
                        <img src={item.ownerAvatar} className="w-6 h-6 rounded-full border border-white/50" alt={item.owner} />
                        <p className="text-white/90 text-xs font-medium">{item.owner}</p>
                    </div>
                </div>
            </div>

            <div className="p-4 space-y-2 relative bg-white/30 backdrop-blur-sm">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className={`font-bold text-gray-800 truncate pr-2 ${sketchMode ? 'font-serif italic' : ''}`}>{item.title}</h3>
                        <p className="text-xs text-gray-500">{item.brand} • {item.size}</p>
                    </div>
                    <span className="glass px-2 py-1 rounded-lg text-sm font-bold text-rose-600 shadow-sm">
                        ${item.aiPrice}
                    </span>
                </div>

                <div className="pt-2 grid grid-cols-2 gap-2">
                    <button
                        onClick={() => onSwap(item)}
                        className="btn-primary flex items-center justify-center gap-2 group-active:scale-95 text-xs px-2"
                    >
                        <RefreshCw className="w-3 h-3" />
                        Swap
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); useSwapStore.getState().addToCart(item); }}
                        className="bg-white border border-rose-200 text-rose-500 font-bold py-2 rounded-2xl hover:bg-rose-50 transition-colors flex items-center justify-center gap-2 active:scale-95 text-xs"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ItemCard;
