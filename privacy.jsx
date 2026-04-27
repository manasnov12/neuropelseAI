const { motion } = window.Motion;

window.PrivacyPage = ({ setCurrentPage }) => {
    return (
        <div className="pt-32 pb-20 max-w-4xl mx-auto px-6 min-h-screen transition-colors duration-500">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-4">
                        <i className="las la-user-lock text-emerald-500"></i> Privacy Policy
                    </h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                        Last updated: <span className="font-semibold text-emerald-600 dark:text-emerald-400">April 2026</span>
                    </p>
                </div>

                <div className="space-y-12 text-lg text-gray-700 dark:text-gray-300 leading-relaxed bg-white dark:bg-[#111] p-10 md:p-14 rounded-[40px] shadow-xl border-2 border-gray-100 dark:border-white/10">
                    <p className="text-xl font-medium text-gray-800 dark:text-gray-200">
                        At NeuroVerseAI, protecting your neural privacy is our highest priority. We treat your biological data with the same strict confidentiality as medical records.
                    </p>
                    
                    <section>
                        <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                            <i className="las la-database text-blue-500"></i> 1. Information We Collect
                        </h2>
                        <p>We collect and process biological intelligence data with the utmost security. This includes explicit EEG, ECG, and EMG sensory data mapping uploaded via your authorized devices. We also collect basic user metadata such as email, usage metrics, and network routing information strictly for platform stability.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                            <i className="las la-chart-network text-purple-500"></i> 2. How We Use Your Data
                        </h2>
                        <p>Your absolute neural mapping data is never sold or handed to third-party commercial entities. We process your biological signals solely to generate your personal cognitive and neuromotor profile visualizations in the Dashboard app. Anonymized topological patterns may be used to enhance our central diagnostic AI models only if explicit opt-in is granted.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                            <i className="las la-shield-alt text-emerald-500"></i> 3. Security and Storage
                        </h2>
                        <p>Your biometrics are encrypted end-to-end (E2EE) using military-grade AES-256 and post-quantum encryption protocols. Neural decryption keys are dynamically generated and kept local to your authenticated device hardware.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-heading font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                            <i className="las la-trash-alt text-red-500"></i> 4. Control and Erasure
                        </h2>
                        <p>You maintain ultimate sovereignty over your neural maps. You can permanently delete your cognitive profile from our mainframes at any time through the application settings. Upon execution of the erasure protocol, data is systematically scrubbed from both hot nodes and cold archive backups within 30 days.</p>
                    </section>
                </div>
            </motion.div>

            {/* Footer added to Resource Page */}
            <footer className="bg-white dark:bg-[#050505] border-t-2 border-gray-200 dark:border-white/10 pt-20 pb-10 transition-colors duration-500 relative overflow-hidden mt-20 -mx-6 px-6">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-emerald-500/10 dark:bg-emerald-900/20 blur-[120px] rounded-full pointer-events-none"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        <div className="md:col-span-1 md:border-r border-gray-200 dark:border-white/10 pr-0 md:pr-8">
                            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); window.scrollTo(0, 0); }} className="flex items-center space-x-2.5 mb-6 group">
                                <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-teal-50 dark:from-emerald-900/50 dark:to-teal-900/30 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300">
                                    <i className="las la-brain text-2xl text-emerald-700 dark:text-emerald-400"></i>
                                </div>
                                <span className="text-2xl font-special font-bold tracking-tight text-gray-900 dark:text-white transition-colors duration-500">
                                    NeuroVerse<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">AI</span>
                                </span>
                            </a>
                            <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed mb-6 font-medium">
                                Bridging the gap between the human biological network and advanced artificial intelligence.
                            </p>
                        </div>

                        <div className="md:col-span-1 lg:pl-8">
                            <h4 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-6">Quick Links</h4>
                            <ul className="space-y-4">
                                {["Home", "About", "Services", "Contact"].map((link) => (
                                    <li key={link}>
                                        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(link.toLowerCase()); window.scrollTo(0,0); }} className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group">
                                            <i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="md:col-span-1">
                            <h4 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-6">Resources</h4>
                            <ul className="space-y-4">
                                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('privacy'); window.scrollTo(0,0); }} className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Privacy Policy</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('terms'); window.scrollTo(0,0); }} className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Terms of Service</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('ethics'); window.scrollTo(0,0); }} className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Data Ethics</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('security'); window.scrollTo(0,0); }} className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Security Protocol</a></li>
                            </ul>
                        </div>

                        <div className="md:col-span-1">
                            <h4 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-6">Connect</h4>
                            <p className="text-gray-500 dark:text-gray-400 font-medium mb-6 text-sm">Join our network and stay updated with cognitive breakthroughs.</p>
                            <div className="flex space-x-4">
                                <a href="#" className="w-12 h-12 rounded-full bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#E1306C] hover:text-white hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-[0_10px_20px_rgba(225,48,108,0.4)] hover:-translate-y-1">
                                    <i className="lab la-instagram text-2xl"></i>
                                </a>
                                <a href="#" className="w-12 h-12 rounded-full bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#0077b5] hover:text-white hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-[0_10px_20px_rgba(0,119,181,0.4)] hover:-translate-y-1">
                                    <i className="lab la-linkedin-in text-2xl"></i>
                                </a>
                                <a href="#" className="w-12 h-12 rounded-full bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#FF0000] hover:text-white hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-[0_10px_20px_rgba(255,0,0,0.4)] hover:-translate-y-1">
                                    <i className="lab la-youtube text-2xl"></i>
                                </a>
                                <a href="#" className="w-12 h-12 rounded-full bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-white/10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-[#25D366] hover:text-white hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-[0_10px_20px_rgba(37,211,102,0.4)] hover:-translate-y-1">
                                    <i className="lab la-whatsapp text-2xl"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
                        <p className="text-gray-500 dark:text-gray-500 font-medium text-sm">
                            &copy; {new Date().getFullYear()} NeuroVerseAI. All cognitive systems operational.
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 font-bold text-base flex items-center justify-center md:justify-start">
                            Created by <span className="ml-2 px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer">Debuggers Squad</span>
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};
