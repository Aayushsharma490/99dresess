import React, { useState } from 'react';
import { useSwapStore } from '../stores/swapStore';
import { CheckCircle, CreditCard, MapPin, Loader2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cart, clearCart } = useSwapStore();
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Processing, 4: Success
    const [loading, setLoading] = useState(false);

    const handlePayment = () => {
        setStep(3);
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(4);
            clearCart();
        }, 3000);
    };

    if (step === 4) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center space-y-6 animate-slide-in">
                    <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Sparkles className="w-12 h-12 text-emerald-600 animate-pulse" />
                    </div>
                    <h1 className="text-4xl font-black text-gray-800">Order Confirmed!</h1>
                    <p className="text-gray-500 max-w-md mx-auto">
                        Your fashion gems are on their way. Get ready to turn heads!
                    </p>
                    <button onClick={() => navigate('/')} className="btn-primary">
                        Continue Shopping
                    </button>

                    {/* Confetti simulation (CSS only for simplicity) */}
                    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                        {[...Array(20)].map((_, i) => (
                            <div key={i} className="absolute top-0 w-2 h-2 bg-rose-500 rounded-full animate-pulse"
                                style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random()}s`, opacity: 0.5 }} />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (step === 3) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center space-y-4">
                    <Loader2 className="w-12 h-12 text-rose-500 animate-spin mx-auto" />
                    <h2 className="text-2xl font-bold text-gray-800">Processing Payment...</h2>
                    <p className="text-gray-500">Securing your items</p>
                </div>
            </div>
        )
    }

    return (
        <div className="pt-24 pb-24 px-6 max-w-2xl mx-auto min-h-screen">
            <div className="flex items-center justify-between mb-8 opacity-50">
                <div className={`flex items-center gap-2 ${step >= 1 ? 'text-rose-600 font-bold opacity-100' : ''}`}>
                    <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">1</div>
                    <span>Shipping</span>
                </div>
                <div className="h-0.5 flex-1 bg-gray-200 mx-4" />
                <div className={`flex items-center gap-2 ${step >= 2 ? 'text-rose-600 font-bold opacity-100' : ''}`}>
                    <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center">2</div>
                    <span>Payment</span>
                </div>
            </div>

            <div className="glass p-8 rounded-3xl animate-slide-in">
                {step === 1 ? (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <MapPin className="text-rose-500" /> Shipping Address
                        </h2>
                        <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input required placeholder="First Name" className="p-3 bg-white/50 rounded-xl border border-gray-200 w-full" />
                                <input required placeholder="Last Name" className="p-3 bg-white/50 rounded-xl border border-gray-200 w-full" />
                            </div>
                            <input required placeholder="Street Address" className="p-3 bg-white/50 rounded-xl border border-gray-200 w-full" />
                            <div className="grid grid-cols-2 gap-4">
                                <input required placeholder="City" className="p-3 bg-white/50 rounded-xl border border-gray-200 w-full" />
                                <input required placeholder="ZIP Code" className="p-3 bg-white/50 rounded-xl border border-gray-200 w-full" />
                            </div>
                            <button type="submit" className="btn-primary w-full mt-4">Continue to Payment</button>
                        </form>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <CreditCard className="text-rose-500" /> Payment Method
                        </h2>

                        <div className="p-4 border border-rose-200 bg-rose-50/50 rounded-xl flex items-center gap-4">
                            <div className="w-12 h-8 bg-gray-800 rounded flex items-center justify-center text-white text-xs font-bold">VISA</div>
                            <div>
                                <p className="font-bold text-gray-800">•••• •••• •••• 4242</p>
                                <p className="text-xs text-gray-500">Expires 12/28</p>
                            </div>
                            <CheckCircle className="ml-auto w-6 h-6 text-rose-500" />
                        </div>

                        <div className="space-y-4 pt-4">
                            <div className="flex justify-between font-bold text-lg border-t border-gray-100 pt-4">
                                <span>Total to Pay</span>
                                <span>${(cart.reduce((s, i) => s + i.aiPrice, 0) + 2.99).toFixed(2)}</span>
                            </div>
                            <button onClick={handlePayment} className="btn-primary w-full">
                                Confirm Order
                            </button>
                            <button onClick={() => setStep(1)} className="w-full text-gray-500 py-2 hover:text-gray-800">
                                Back to Shipping
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Checkout;
