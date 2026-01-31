import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { useSwapStore } from '../stores/swapStore';
import ItemCard from '../components/ItemCard';
import SwapModal from '../components/SwapModal';

const Dashboard = () => {
    const { availableItems, requestSwap } = useSwapStore();
    const [selectedItem, setSelectedItem] = useState(null);
    const [filter, setFilter] = useState('');

    const filteredItems = availableItems.filter(item =>
        item.title.toLowerCase().includes(filter.toLowerCase()) ||
        item.category.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div className="pb-24 pt-24 px-6 md:px-0">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 mb-2">
                            Discover
                        </h1>
                        <p className="text-gray-500 text-lg">Find your next favorite piece.</p>
                    </div>

                    <div className="flex gap-2">
                        <div className="relative group">
                            <input
                                type="text"
                                placeholder="Search items..."
                                className="pl-12 pr-4 py-3 rounded-2xl border-none ring-1 ring-gray-200 focus:ring-rose-400 outline-none w-full md:w-64 transition-shadow shadow-sm focus:shadow-md"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            />
                            <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5 group-focus-within:text-rose-500 transition-colors" />
                        </div>
                        <button className="p-3 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                            <Filter className="w-5 h-5 text-gray-600" />
                        </button>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {filteredItems.map(item => (
                        <ItemCard
                            key={item.id}
                            item={item}
                            onSwap={setSelectedItem}
                        />
                    ))}
                </div>

                {/* Empty State */}
                {filteredItems.length === 0 && (
                    <div className="text-center py-20 opacity-50">
                        <p className="text-xl">No items found matching your style.</p>
                    </div>
                )}
            </div>

            <SwapModal
                item={selectedItem}
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                onConfirm={() => requestSwap(selectedItem.id)}
            />
        </div>
    );
};

export default Dashboard;
