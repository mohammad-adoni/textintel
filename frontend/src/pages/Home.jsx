import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Zap, Shield, FileText } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <FileText className="h-8 w-8 text-blue-600" />
                        <span className="text-xl font-bold text-slate-900">TextIntel</span>
                    </div>
                    <div className="space-x-4">
                        <Link to="/login" className="text-slate-600 hover:text-slate-900 font-medium">Log in</Link>
                        <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Get Started</Link>
                    </div>
                </div>
            </nav>

            <main>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl font-extrabold text-slate-900 mb-6"
                    >
                        Transform Your Content with <span className="text-blue-600">AI Intelligence</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto"
                    >
                        Summarize documents, chat with your files, and get deep insights in seconds using advanced AI models.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex justify-center space-x-4"
                    >
                        <Link to="/register" className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg font-medium hover:bg-blue-700 shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
                            Start for Free
                        </Link>
                    </motion.div>
                </div>

                <div className="bg-white py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="p-6 bg-slate-50 rounded-2xl">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 text-blue-600">
                                    <Zap className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Instant Summarization</h3>
                                <p className="text-slate-600">Turn long PDF/DOCX files into concise summaries. Choose between bullet points, abstractive, or ELI5 modes.</p>
                            </div>
                            <div className="p-6 bg-slate-50 rounded-2xl">
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 text-green-600">
                                    <FileText className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Chat with Documents</h3>
                                <p className="text-slate-600">Ask questions about your uploaded files and get accurate answers based on the context.</p>
                            </div>
                            <div className="p-6 bg-slate-50 rounded-2xl">
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 text-purple-600">
                                    <Shield className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">Secure & Private</h3>
                                <p className="text-slate-600">Your data is processed securely. Create an account to save your history and manage your documents.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Home;
