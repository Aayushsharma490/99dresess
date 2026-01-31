import React from 'react';
import { useSwapStore } from '../stores/swapStore';
import { User, Wallet, History, Package } from 'lucide-react';
import ItemCard from '../components/ItemCard';

const Profile = () => {
    const { wallet, userItems, swaps } = useSwapStore();

    return (
        <div className="pt-24 pb-24 px-6 max-w-5xl mx-auto space-y-8">
            {/* Profile Header */}
            <div className="relative glass p-8 rounded-3xl overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-gradient-to-br from-rose-400/20 to-purple-500/20 blur-3xl rounded-full -mr-16 -mt-16" />

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-rose-500 to-orange-500">
                        <div className="w-full h-full rounded-full overflow-hidden border-4 border-white bg-gray-100 flex items-center justify-center">
                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" alt="Profile" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    <div className="text-center md:text-left space-y-2">
                        <h1 className="text-3xl font-bold text-gray-800">Sarah Jenkins</h1>
                        <p className="text-gray-500">Fashion Enthusiast • San Francisco</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                            <div className="flex items-center gap-2 bg-white/60 px-4 py-2 rounded-xl">
                                <Wallet className="w-4 h-4 text-emerald-500" />
                                <span className="font-bold text-gray-700">${wallet.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white/60 px-4 py-2 rounded-xl">
                                <Package className="w-4 h-4 text-blue-500" />
                                <span className="font-bold text-gray-700">{userItems.length} listed</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Tabs */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">My Closet</h2>

                {userItems.length === 0 ? (
                    <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-3xl">
                        <p className="text-gray-400">You haven't listed any items yet.</p>
                        <a href="/upload" className="text-rose-500 font-semibold hover:underline mt-2 inline-block">Start listing now</a>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {userItems.map(item => (
                            <ItemCard key={item.id} item={item} onSwap={() => { }} />
                        ))}
                    </div>
                )}
            </div>

            {/* Swaps History */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-800">Swap History</h2>

                <div className="glass rounded-2xl overflow-hidden">
                    {swaps.length === 0 ? (
                        <div className="p-8 text-center text-gray-400">No swap history yet.</div>
                    ) : (
                        swaps.map(swap => (
                            <div key={swap.id} className="p-4 border-b border-gray-100 last:border-0 hover:bg-white/40 transition-colors flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <img src={swap.item.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                                    <div>
                                        <p className="font-bold text-gray-700">{swap.item.title}</p>
                                        <p className="text-xs text-gray-400">{new Date(swap.timestamp).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize 
                               ${swap.status === 'accepted' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'}`}>
                                    {swap.status}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>

        </div>
    );
};

export default Profile;
