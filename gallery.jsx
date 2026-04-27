const { motion, AnimatePresence } = window.Motion;
const { useState } = React;

window.GalleryPage = ({ setCurrentPage }) => {
    const [selectedItem, setSelectedItem] = useState(null);
    // Placeholder items for the gallery
    const galleryItems = [
        { id: 1, type: "image", url: "./assets/gallery1.jpg.jpeg", title: "Motor Control via Brainwaves", category: "Hardware Test" },
        { id: 2, type: "image", url: "./assets/gallery2.jpg.jpeg", title: "Team Collaboration & EEG Testing", category: "Research" },
        { id: 3, type: "image", url: "./assets/gallery3.jpg.jpeg", title: "Real-time Signal Processing", category: "Lab Testing" },
        { id: 4, type: "image", url: "./assets/gallery4.jpg.jpeg", title: "Live Event Demonstration", category: "Public Expo" },
        { id: 5, type: "image", url: "./assets/gallery_dashboard.jpg", title: "Cognitive Dashboard UI", category: "Software" },
        { id: 6, type: "image", url: "./assets/device_analyzer.png", title: "Analyzer Prototype", category: "Concept" },
        { id: 7, type: "image", url: "./assets/gallery5.jpg", title: "Team Debugging Session", category: "Team" },
        { id: 8, type: "image", url: "./assets/gallery6.jpg", title: "Live Hardware Setup", category: "Setup" },
        { id: 9, type: "video", url: "./assets/video1.mp4", title: "Hardware Demonstration 1", category: "Video Demo" },
        { id: 10, type: "video", url: "./assets/video2.mp4", title: "Hardware Demonstration 2", category: "Video Demo" }
    ];

    return (
        <div className="pt-32 pb-20 min-h-screen transition-colors duration-500 relative overflow-hidden bg-white/50 dark:bg-transparent">
            {/* Ambient Background Glows */}
            <div className="absolute top-20 -left-64 w-96 h-96 bg-blue-200/50 dark:bg-blue-900/20 rounded-full mix-blend-multiply filter blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-40 -right-64 w-96 h-96 bg-emerald-200/50 dark:bg-emerald-900/20 rounded-full mix-blend-multiply filter blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-6">Our Innovation Gallery</h1>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                        Explore our latest research, prototype developments, and neural mapping demonstrations through our visual archive.
                    </p>
                </motion.div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    {galleryItems.map((item, idx) => (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-5%" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            key={item.id} 
                            onClick={() => setSelectedItem(item)}
                            className="bg-white dark:bg-[#111] rounded-3xl overflow-hidden border-2 border-gray-100 dark:border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.05)] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
                        >
                            <div className="relative h-64 overflow-hidden bg-gray-100 dark:bg-gray-800">
                                {item.type === 'video' ? (
                                    <video src={item.url} autoPlay loop muted playsInline className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"></video>
                                ) : (
                                    <img src={item.url} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-40 group-hover:opacity-70 transition-opacity duration-300 pointer-events-none"></div>
                            </div>
                            <div className="p-6 relative z-10">
                                <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 mb-2">
                                    <i className={`las ${item.type === 'video' ? 'la-video' : 'la-image'} text-lg`}></i>
                                    <span className="text-sm font-semibold uppercase tracking-wider">{item.type}</span>
                                </div>
                                <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                    {item.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox / Modal */}
            <AnimatePresence>
                {selectedItem && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }} 
                        onClick={() => setSelectedItem(null)}
                        className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-8 cursor-zoom-out"
                    >
                        <button 
                            className="absolute top-6 right-6 text-white/70 hover:text-white bg-black/40 hover:bg-black/60 rounded-full w-12 h-12 flex items-center justify-center backdrop-blur-sm transition-all focus:outline-none z-50 hover:scale-110"
                            onClick={(e) => { e.stopPropagation(); setSelectedItem(null); }}
                        >
                            <i className="las la-times text-2xl"></i>
                        </button>
                        
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0, y: 20 }} 
                            animate={{ scale: 1, opacity: 1, y: 0 }} 
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-5xl w-full bg-[#050505] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-white/10 cursor-default"
                        >
                            {selectedItem.type === 'video' ? (
                                <video src={selectedItem.url} autoPlay loop controls className="w-full h-auto max-h-[80vh] object-contain bg-black"></video>
                            ) : (
                                <img src={selectedItem.url} alt={selectedItem.title} className="w-full h-auto max-h-[80vh] object-contain bg-black" />
                            )}
                            
                            <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent pointer-events-none flex flex-col items-start justify-end">
                                <span className="px-4 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-black uppercase rounded-full mb-3 tracking-widest shadow-lg">
                                    {selectedItem.category}
                                </span>
                                <h3 className="text-2xl md:text-3xl font-heading font-black text-white drop-shadow-md">
                                    {selectedItem.title}
                                </h3>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Global Footer Fragment */}
            <footer className="bg-white dark:bg-[#050505] border-t-2 border-gray-200 dark:border-white/10 pt-20 pb-10 transition-colors duration-500 relative overflow-hidden -mx-6 px-6">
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
                                {["Home", "About", "Services", "Gallery", "Contact"].map((link) => (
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
