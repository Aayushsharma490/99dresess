import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Ensure react-router-dom is installed
import UploadDropzone from '../components/UploadDropzone';
import { estimatePrice, analyzeStyle } from '../utils/aiValuation';
import { useSwapStore } from '../stores/swapStore';
import { Loader2, Sparkles } from 'lucide-react';

const Upload = () => {
    const navigate = useNavigate();
    const { uploadItem, addToWallet } = useSwapStore();
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [analysis, setAnalysis] = useState(null);

    const handleFileSelect = async (selectedFile, previewUrl) => {
        setFile(selectedFile);
        setPreview(previewUrl);
        setAnalyzing(true);

        // Parallel AI tasks
        const [price, style] = await Promise.all([
            estimatePrice(selectedFile),
            analyzeStyle(selectedFile)
        ]);

        setAnalysis({ price, style });
        setAnalyzing(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const newItem = {
            title: formData.get('title'),
            description: formData.get('description'),
            image: preview,
            aiPrice: analysis.price,
            category: analysis.style, // Using style as category for now
            brand: 'Unknown',
            size: 'M', // Mock default
        };

        uploadItem(newItem);
        addToWallet(5.00); // Reward for listing
        navigate('/profile');
    };

    return (
        <div className="pt-24 pb-24 px-6 max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-orange-500">
                List an Item
            </h1>

            <div className="glass p-8 rounded-3xl space-y-8 animate-slide-in">
                <UploadDropzone onFileSelect={handleFileSelect} />

                {analyzing && (
                    <div className="flex items-center gap-3 text-rose-500 font-semibold bg-rose-50 p-4 rounded-xl border border-rose-100">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing style and market value...
                    </div>
                )}

                {analysis && (
                    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-100 flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-emerald-600 mt-1" />
                        <div>
                            <p className="font-bold text-emerald-800">AI Valuation Complete!</p>
                            <p className="text-sm text-emerald-600">
                                Valued at <span className="font-bold text-lg">${analysis.price}</span> based on
                                recent sales of similar {analysis.style} items.
                            </p>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Item Title</label>
                        <input
                            name="title"
                            type="text"
                            required
                            placeholder="e.g. Vintage Floral Summer Dress"
                            className="w-full p-3 rounded-xl bg-white/50 border border-gray-200 focus:ring-2 focus:ring-rose-500 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <textarea
                            name="description"
                            required
                            placeholder="Tell us about the condition, fit, and story..."
                            rows="4"
                            className="w-full p-3 rounded-xl bg-white/50 border border-gray-200 focus:ring-2 focus:ring-rose-500 outline-none resize-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={!analysis || analyzing}
                        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        List Item & Earn $5.00
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Upload;
