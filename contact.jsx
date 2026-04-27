const { motion } = window.Motion;
const { useState } = React;

window.ContactPage = ({ setCurrentPage }) => {
    const [status, setStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData);
            
            if (window.firebaseAPI && window.firebaseAPI.db) {
                const { db, collection, addDoc, serverTimestamp } = window.firebaseAPI;
                await addDoc(collection(db, "transmissions"), {
                    subjectName: data.subjectName,
                    email: data.email,
                    message: data.message,
                    timestamp: serverTimestamp()
                });
            } else {
                console.warn("Firebase API is not globally available.");
            }

            setStatus("Message transmitted securely to our neural network. We will respond shortly.");
            e.target.reset();
            setTimeout(() => setStatus(null), 5000);
        } catch (error) {
            console.error("Error submitting transmission: ", error);
            setStatus("Transmission failed. Please check your connection and try again.");
            setTimeout(() => setStatus(null), 5000);
        }
    };

    return (
        <div className="pt-32 pb-20 max-w-7xl mx-auto px-6 min-h-screen transition-colors duration-500">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-6">Establish Connection</h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
                            Have questions about our brain-computer interfaces or enterprise solutions? Reach out to our specialized team of neuro-technicians.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        <div className="bg-white dark:bg-[#111] p-8 rounded-3xl border-2 border-gray-100 dark:border-white/10 shadow-lg flex flex-col items-center text-center group transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center mb-6 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                                <i className="las la-map-marker-alt text-4xl"></i>
                            </div>
                            <h4 className="font-heading font-bold text-gray-900 dark:text-white text-xl mb-2">Headquarters</h4>
                            <p className="text-gray-600 dark:text-gray-400 text-lg">101 Neural Pathway<br/>Silicon Valley, CA</p>
                        </div>
                        <div className="bg-white dark:bg-[#111] p-8 rounded-3xl border-2 border-gray-100 dark:border-white/10 shadow-lg flex flex-col items-center text-center group transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                                <i className="las la-envelope text-4xl"></i>
                            </div>
                            <h4 className="font-heading font-bold text-gray-900 dark:text-white text-xl mb-2">Email Protocol</h4>
                            <p className="text-gray-600 dark:text-gray-400 text-lg">signals@neuroverse.ai<br/>support@neuroverse.ai</p>
                        </div>
                        <div className="bg-white dark:bg-[#111] p-8 rounded-3xl border-2 border-gray-100 dark:border-white/10 shadow-lg flex flex-col items-center text-center group transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 rounded-full bg-orange-50 dark:bg-orange-900/30 flex items-center justify-center mb-6 text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform">
                                <i className="las la-phone text-4xl"></i>
                            </div>
                            <h4 className="font-heading font-bold text-gray-900 dark:text-white text-xl mb-2">Direct Line</h4>
                            <p className="text-gray-600 dark:text-gray-400 text-lg">+1 (800) SYNAPSE<br/>Mon - Fri, 9am - 6pm</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-white dark:bg-[#111] p-10 md:p-12 rounded-[40px] shadow-2xl border-2 border-gray-100 dark:border-white/10 max-w-3xl mx-auto">
                        <h3 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-8 text-center">Send a Transmission</h3>
                        
                        {status && (
                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 p-5 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-300 rounded-2xl border border-emerald-200 dark:border-emerald-800/50 font-ui font-medium flex items-center shadow-inner">
                                <i className="las la-check-circle text-2xl mr-3"></i>
                                {status}
                            </motion.div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-sm font-bold tracking-wide text-gray-700 dark:text-gray-300 mb-3 ml-2 uppercase">Subject Name</label>
                                <input name="subjectName" type="text" required className="w-full px-6 py-4 bg-gray-50/50 dark:bg-white/5 border-2 border-gray-200 dark:border-white/10 rounded-2xl text-gray-900 dark:text-white focus:bg-white dark:focus:bg-[#151515] focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all font-medium text-lg" placeholder="Enter your name" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold tracking-wide text-gray-700 dark:text-gray-300 mb-3 ml-2 uppercase">Communication Link</label>
                                <input name="email" type="email" required className="w-full px-6 py-4 bg-gray-50/50 dark:bg-white/5 border-2 border-gray-200 dark:border-white/10 rounded-2xl text-gray-900 dark:text-white focus:bg-white dark:focus:bg-[#151515] focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all font-medium text-lg" placeholder="name@domain.com" />
                            </div>
                        </div>
                        <div className="mb-10">
                            <label className="block text-sm font-bold tracking-wide text-gray-700 dark:text-gray-300 mb-3 ml-2 uppercase">Message Payload</label>
                            <textarea name="message" required rows="5" className="w-full px-6 py-4 bg-gray-50/50 dark:bg-white/5 border-2 border-gray-200 dark:border-white/10 rounded-2xl text-gray-900 dark:text-white focus:bg-white dark:focus:bg-[#151515] focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all font-medium text-lg resize-none" placeholder="How can we assist your cognitive journey?"></textarea>
                        </div>
                        <button type="submit" className="w-full py-5 bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 text-white font-ui font-bold text-xl rounded-2xl shadow-[0_15px_30px_-10px_rgba(16,185,129,0.5)] hover:shadow-[0_20px_40px_-10px_rgba(16,185,129,0.7)] hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center space-x-3">
                            <span>Transmit Data</span>
                            <i className="las la-paper-plane text-2xl"></i>
                        </button>
                    </form>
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
