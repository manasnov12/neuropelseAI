const { motion } = window.Motion;

const FadeIn = ({ children, delay = 0, className = "" }) => (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-5%" }}
        transition={{ duration: 0.8, delay: delay, ease: "easeOut" }}
        className={className}
    >
        {children}
    </motion.div>
);

window.AboutPage = ({ setCurrentPage }) => {
    return (
        <div className="pt-32 min-h-screen transition-colors duration-500 relative overflow-hidden bg-white/50 dark:bg-transparent">
            {/* Ambient Backgrounds */}
            <div className="absolute top-20 -left-64 w-96 h-96 bg-blue-200/50 dark:bg-blue-900/20 rounded-full mix-blend-multiply filter blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-40 -right-64 w-96 h-96 bg-emerald-200/50 dark:bg-emerald-900/20 rounded-full mix-blend-multiply filter blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 pb-24">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-20">
                    <h1 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 dark:text-white mb-6 drop-shadow-sm tracking-tight transition-colors duration-500">
                        Pioneering the Future of <br className="hidden md:block"/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Neural Integration</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto font-medium leading-relaxed transition-colors duration-500">
                        We are building a next-generation brainwave analyzer that integrates EEG, ECG, and EMG signals into a single intelligent system. Our goal is to simplify complex medical technology and make it accessible, portable, and efficient.
                    </p>
                </motion.div>

                {/* The Problem */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
                    <FadeIn delay={0.1}>
                        <div className="relative group rounded-3xl overflow-hidden shadow-2xl border-2 border-gray-200 dark:border-white/10">
                            <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-[#050505]/90 to-transparent z-10 pointer-events-none"></div>
                            <img src="./assets/medical_dashboard.png" alt="Medical Dashboard" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute bottom-6 left-6 z-20 flex items-center space-x-3">
                                <span className="flex h-3 w-3 rounded-full bg-red-500 animate-pulse"></span>
                                <span className="text-white font-bold tracking-widest text-sm uppercase drop-shadow-md">System Overload</span>
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2} className="space-y-8">
                        <div>
                            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-red-50 dark:bg-rose-900/20 text-red-600 dark:text-rose-400 font-bold text-sm mb-4 border border-red-200 dark:border-rose-800">
                                <i className="las la-exclamation-triangle text-lg"></i>
                                <span>The Problem</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-gray-900 dark:text-white mb-6">Traditional Systems Are Limited</h2>
                            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6 font-medium">
                                Today’s healthcare systems for monitoring brain, heart, and muscle activity are often:
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Expensive and not affordable for everyone",
                                    "Bulky and restricted to hospitals or labs",
                                    "Difficult to use without expert supervision",
                                    "Limited in continuous, real-time monitoring"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start">
                                        <i className="las la-times-circle text-2xl text-red-500 mr-3 mt-0.5"></i>
                                        <span className="text-gray-700 dark:text-gray-300 text-lg font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-6 text-gray-600 dark:text-gray-400 text-lg font-medium italic border-l-4 border-red-500 pl-4">
                                Because of this, early detection and regular monitoring become challenging for many people.
                            </p>
                        </div>
                    </FadeIn>
                </div>

                {/* Our Solution */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
                    <FadeIn delay={0.2} className="space-y-8 order-2 lg:order-1">
                        <div>
                            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-bold text-sm mb-4 border border-emerald-200 dark:border-emerald-800">
                                <i className="las la-check-circle text-lg"></i>
                                <span>Our Solution</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-gray-900 dark:text-white mb-6">Intelligent & Accessible Care</h2>
                            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6 font-medium">
                                We are solving this problem by developing a compact, all-in-one system that can capture and analyze bio-signals in real time. By combining neuroscience with modern electronics and signal processing, our system:
                            </p>
                            <ul className="space-y-4">
                                {[
                                    "Collects electrical signals from the brain (EEG), heart (ECG), and muscles (EMG)",
                                    "Processes the data using smart algorithms",
                                    "Converts raw signals into meaningful insights",
                                    "Enables easy and continuous health monitoring"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start">
                                        <i className="las la-check text-2xl text-emerald-500 mr-3 mt-0.5"></i>
                                        <span className="text-gray-700 dark:text-gray-300 text-lg font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-6 text-gray-600 dark:text-gray-400 text-lg font-medium bg-emerald-50 dark:bg-emerald-900/10 p-5 rounded-2xl border border-emerald-100 dark:border-emerald-800/50 shadow-sm text-center md:text-left">
                                Our focus is to create a device that is simple to use, portable, and efficient — making advanced diagnostics available beyond hospitals.
                            </p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.1} className="order-1 lg:order-2">
                        <div className="relative group rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-200 dark:border-emerald-500/30">
                            <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-emerald-900/90 to-transparent z-10 pointer-events-none"></div>
                            <img src="./assets/device_analyzer.png" alt="Futuristic Analyzer" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute bottom-6 left-6 z-20 flex items-center space-x-3">
                                <i className="las la-shield-alt text-3xl text-emerald-400"></i>
                                <span className="text-white font-bold tracking-widest text-sm uppercase drop-shadow-md">Portable Diagnostic Unit</span>
                            </div>
                        </div>
                    </FadeIn>
                </div>

                {/* What We Do */}
                <FadeIn delay={0.1}>
                    <div className="mb-24">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-gray-900 dark:text-white mb-4">What We Do</h2>
                            <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">Bridging biology and technology through real-time signal analysis.</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                            {[
                                { title: "Brain Monitoring", desc: "Real-time brain activity monitoring using EEG", icon: "la-brain", gradient: "from-blue-500 to-indigo-600" },
                                { title: "Heart Tracking", desc: "Heart signal tracking through ECG", icon: "la-heartbeat", gradient: "from-rose-500 to-red-600" },
                                { title: "Muscle Detection", desc: "Muscle activity detection with EMG", icon: "la-dumbbell", gradient: "from-orange-500 to-amber-600" },
                                { title: "Smart Analysis", desc: "Smart signal processing and data analysis", icon: "la-microchip", gradient: "from-violet-500 to-purple-600" },
                                { title: "Portable Design", desc: "Compact and portable device design", icon: "la-laptop-medical", gradient: "from-emerald-500 to-teal-600" }
                            ].map((feature, i) => (
                                <motion.div key={i} whileHover={{ y: -5 }} className="bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-3xl p-6 text-center shadow-lg hover:shadow-xl transition-all group">
                                    <div className={`w-16 h-16 mx-auto rounded-2xl mb-4 flex items-center justify-center bg-gradient-to-br ${feature.gradient} text-white shadow-md group-hover:scale-110 transition-transform`}>
                                        <i className={`las ${feature.icon} text-3xl`}></i>
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </FadeIn>

                {/* Why This Matters & Our Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <FadeIn delay={0.2} className="h-full">
                        <div className="bg-gradient-to-br from-indigo-500 to-blue-700 p-10 rounded-[35px] text-white shadow-2xl h-full flex flex-col justify-between border-2 border-blue-400/30 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[60px] pointer-events-none group-hover:scale-150 transition-transform duration-700"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-xl mb-6">
                                    <i className="las la-globe-americas text-4xl"></i>
                                </div>
                                <h3 className="text-3xl font-heading font-bold mb-4">Why This Matters</h3>
                                <p className="text-lg font-medium opacity-90 leading-relaxed mb-8">
                                    Traditional medical systems are often bulky, expensive, and limited to clinical environments. Our project focuses on creating a lightweight and user-friendly solution that brings advanced diagnostics closer to everyday life.
                                </p>
                                <div className="bg-black/20 p-6 rounded-2xl backdrop-blur-sm">
                                    <h4 className="font-bold mb-3">This system can help in:</h4>
                                    <ul className="space-y-2 opacity-90 text-sm font-medium">
                                        <li className="flex items-center"><i className="las la-dot-circle mr-2"></i>Early detection of neurological and cardiac conditions</li>
                                        <li className="flex items-center"><i className="las la-dot-circle mr-2"></i>Continuous and remote health monitoring</li>
                                        <li className="flex items-center"><i className="las la-dot-circle mr-2"></i>Supporting research and learning in neuroscience</li>
                                        <li className="flex items-center"><i className="las la-dot-circle mr-2"></i>Building smarter, tech-driven healthcare solutions</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.3} className="h-full">
                        <div className="bg-gradient-to-br from-teal-500 to-emerald-700 p-10 rounded-[35px] text-white shadow-2xl h-full flex flex-col border-2 border-emerald-400/30 relative overflow-hidden group">
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-[60px] pointer-events-none group-hover:scale-150 transition-transform duration-700"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-xl mb-6">
                                    <i className="las la-eye text-4xl"></i>
                                </div>
                                <h3 className="text-3xl font-heading font-bold mb-4">Our Vision</h3>
                                <p className="text-lg font-medium opacity-90 leading-relaxed mb-6">
                                    We believe the future of healthcare is not limited to hospitals. It should be available anywhere, anytime — simple, affordable, and reliable.
                                </p>
                                <p className="text-xl font-special font-bold leading-relaxed pt-6 border-t border-white/20 mt-auto">
                                    "Our vision is to bridge the gap between technology and human biology by creating intelligent systems that make healthcare more accessible, efficient, and future-ready."
                                </p>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>

            {/* Footer added directly to About Page */}
            <footer className="bg-white dark:bg-[#050505] border-t-2 border-gray-200 dark:border-white/10 pt-20 pb-10 transition-colors duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-emerald-500/10 dark:bg-emerald-900/20 blur-[120px] rounded-full pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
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
                                <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Privacy Policy</a></li>
                                <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Terms of Service</a></li>
                                <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Data Ethics</a></li>
                                <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Security Protocol</a></li>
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
