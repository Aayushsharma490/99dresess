import React, { useState } from 'react';
import { UploadCloud, Image as ImageIcon } from 'lucide-react';

const UploadDropzone = ({ onFileSelect }) => {
    const [isDragOver, setIsDragOver] = useState(false);
    const [preview, setPreview] = useState(null);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
            handleFileProcessing(file);
        }
    };

    const handleFileInput = (e) => {
        const file = e.target.files[0];
        if (file) handleFileProcessing(file);
    }

    const handleFileProcessing = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target.result);
        reader.readAsDataURL(file);
        onFileSelect(file, URL.createObjectURL(file)); // Pass object URL for preview elsewhere if needed
    };

    return (
        <div
            className={`relative border-2 border-dashed rounded-3xl p-10 text-center transition-all duration-300 cursor-pointer overflow-hidden
        ${isDragOver ? 'border-rose-500 bg-rose-50/50 scale-[1.01]' : 'border-gray-300 hover:border-rose-400 hover:bg-white/40'}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-upload').click()}
        >
            <input
                id="file-upload"
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleFileInput}
            />

            {preview ? (
                <div className="relative w-full h-64 mx-auto rounded-2xl overflow-hidden shadow-lg animate-slide-in">
                    <img src={preview} alt="Upload preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity backdrop-blur-sm">
                        <p className="text-white font-semibold">Click to change</p>
                    </div>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-tr from-rose-100 to-pink-100 transition-transform duration-300 ${isDragOver ? 'scale-110' : ''}`}>
                        <UploadCloud className={`w-10 h-10 ${isDragOver ? 'text-rose-600' : 'text-rose-400'}`} />
                    </div>
                    <div>
                        <p className="text-xl font-bold text-gray-700">Drop your item here</p>
                        <p className="text-gray-400 text-sm mt-1">or click to browse</p>
                    </div>
                    <div className="flex justify-center gap-2 text-xs text-gray-400 mt-4">
                        <span className="bg-gray-100 px-2 py-1 rounded">JPG</span>
                        <span className="bg-gray-100 px-2 py-1 rounded">PNG</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UploadDropzone;
