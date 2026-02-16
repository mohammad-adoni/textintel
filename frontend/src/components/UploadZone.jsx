import React, { useState, useCallback } from 'react';
import { Upload, Link as LinkIcon, File, Loader } from 'lucide-react';
import api from '../api';
import useStore from '../store';

const UploadZone = ({ onUploadComplete }) => {
    const [dragActive, setDragActive] = useState(false);
    const [loading, setLoading] = useState(false);
    const [url, setUrl] = useState('');
    const addDocument = useStore((state) => state.addDocument);
    const setCurrentDocument = useStore((state) => state.setCurrentDocument);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const processUpload = async (formData) => {
        setLoading(true);
        try {
            const response = await api.post('/documents/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            const doc = response.data;
            addDocument(doc);
            setCurrentDocument(doc);
            onUploadComplete();
        } catch (error) {
            console.error("Upload failed", error);
            alert("Upload failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            const formData = new FormData();
            formData.append('file', file);
            processUpload(formData);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const formData = new FormData();
            formData.append('file', file);
            processUpload(formData);
        }
    };

    const handleUrlSubmit = (e) => {
        e.preventDefault();
        if (!url) return;
        const formData = new FormData();
        formData.append('url', url);
        processUpload(formData);
    };

    return (
        <div className="max-w-2xl mx-auto mt-10 p-6">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-slate-800">Upload Content</h2>
                <p className="text-slate-500 mt-2">Summarize PDFs, Word docs, or Web pages instantly.</p>
            </div>

            <div
                className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-slate-400'
                    }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-10">
                        <Loader className="h-10 w-10 text-blue-500 animate-spin mb-4" />
                        <p className="text-slate-600">Processing your document...</p>
                    </div>
                ) : (
                    <>
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                            <Upload className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-2">Drag & Drop your file here</h3>
                        <p className="text-slate-500 mb-6">Supported formats: PDF, DOCX, TXT</p>

                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            onChange={handleFileChange}
                            accept=".pdf,.docx,.doc,.txt"
                        />
                        <label
                            htmlFor="file-upload"
                            className="inline-block bg-white border border-slate-300 text-slate-700 px-6 py-2 rounded-lg font-medium cursor-pointer hover:bg-slate-50 transition shadow-sm"
                        >
                            Browse Files
                        </label>
                    </>
                )}
            </div>

            <div className="mt-8">
                <div className="flex items-center space-x-4 mb-4">
                    <div className="h-px bg-slate-200 flex-1"></div>
                    <span className="text-slate-400 font-medium text-sm">OR IMPORT FROM URL</span>
                    <div className="h-px bg-slate-200 flex-1"></div>
                </div>

                <form onSubmit={handleUrlSubmit} className="flex shadow-sm rounded-lg overflow-hidden">
                    <div className="bg-slate-50 px-4 flex items-center border border-r-0 border-slate-300 rounded-l-lg">
                        <LinkIcon className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="url"
                        placeholder="Paste website URL here..."
                        className="flex-1 px-4 py-3 border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 font-medium hover:bg-blue-700 transition"
                        disabled={loading}
                    >
                        Import
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UploadZone;
