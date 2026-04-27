const { useState, useEffect } = React;
const { createRoot } = ReactDOM;
const { motion, AnimatePresence } = window.Motion;

/* --- Shared Components & Animations --- */
const FadeIn = ({ children, delay = 0, className = "", direction = "up" }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0, y: direction === 'up' ? 40 : 0 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 1, delay: delay, ease: [0.16, 1, 0.3, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

/* --- 1. Preloader --- */
const Preloader = () => {
    return (
        <motion.div 
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-white dark:bg-[#050505] flex flex-col items-center justify-center transition-colors duration-500"
        >
            <div className="relative w-48 h-48 flex items-center justify-center mb-8">
                <motion.svg width="180" height="180" viewBox="0 0 100 100" className="drop-shadow-[0_10px_40px_rgba(5,150,105,0.6)]">
                    <defs>
                        <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#10b981" />
                            <stop offset="100%" stopColor="#047857" />
                        </linearGradient>
                        <linearGradient id="energyGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#c2410c" />
                        </linearGradient>
                    </defs>
                    <motion.circle cx="50" cy="50" r="44" stroke="url(#glowGrad)" strokeWidth="1.5" fill="none" opacity="0.3" />
                    <motion.circle cx="50" cy="50" r="44" stroke="url(#glowGrad)" strokeWidth="3" strokeDasharray="100 200" fill="none" strokeLinecap="round"
                        animate={{ rotate: 360 }} transition={{ duration: 3, ease: "linear", repeat: Infinity }}
                    />
                    <motion.circle cx="50" cy="50" r="36" stroke="url(#energyGrad)" strokeWidth="2.5" fill="none" strokeDasharray="40 120" strokeLinecap="round"
                        animate={{ rotate: -360 }} transition={{ duration: 2.5, ease: "linear", repeat: Infinity }}
                    />
                    <motion.circle cx="50" cy="50" r="28" fill="url(#glowGrad)" opacity="0.15"
                        animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
                    />
                    <motion.path d="M30 50 L40 50 L45 35 L55 65 L60 50 L70 50" stroke="url(#glowGrad)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                    />
                    <motion.circle cx="45" cy="35" r="5" fill="url(#energyGrad)"
                        animate={{ scale: [1, 1.8, 1], filter: ["blur(0px)", "blur(6px)", "blur(0px)"] }} transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
                    />
                </motion.svg>
            </div>
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}
                className="text-4xl font-special font-bold text-gray-900 dark:text-white tracking-tight transition-colors duration-500 drop-shadow-sm"
            >
                NeuroVerse<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-emerald-400 dark:to-teal-500">AI</span>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }}
                className="mt-4 text-sm text-emerald-700 dark:text-emerald-400 font-bold tracking-[0.3em] uppercase"
            >
                Establishing Neural Link...
            </motion.div>
            <div className="w-72 h-2 bg-gray-200 dark:bg-gray-800 rounded-full mt-12 overflow-hidden shadow-inner transition-colors duration-500">
                <motion.div className="h-full bg-gradient-to-r from-emerald-500 via-teal-600 to-orange-500"
                    initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 2.5, ease: "circIn" }}
                />
            </div>
        </motion.div>
    );
};

/* --- 2. Navbar --- */
const Navbar = ({ setCurrentPage, currentPage, darkMode, setDarkMode, isScrolled = false, user }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const goHome = (e) => { e.preventDefault(); setCurrentPage('home'); setMenuOpen(false); window.scrollTo(0, 0); };
    const closeMenu = () => setMenuOpen(false);

    return (
        <>
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled || currentPage !== 'home' ? 'bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-2xl border-b border-gray-200 dark:border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.05)] dark:shadow-none py-3' : 'bg-transparent py-5'}`}>
            <div className="max-w-7xl mx-auto px-5 flex justify-between items-center relative">

                {/* Logo */}
                <a href="#" onClick={goHome} className="flex items-center space-x-2.5 group z-10">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-teal-50 dark:from-emerald-900/50 dark:to-teal-900/30 rounded-xl flex items-center justify-center shadow-[0_5px_15px_rgba(59,130,246,0.2)] group-hover:shadow-[0_10px_25px_rgba(59,130,246,0.4)] transition-all duration-300">
                        <i className="las la-brain text-2xl text-emerald-700 dark:text-emerald-400"></i>
                    </div>
                    <span className="text-xl font-special font-bold tracking-tight text-gray-900 dark:text-white transition-colors duration-500">
                        NeuroVerse<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">AI</span>
                    </span>
                </a>

                {/* Desktop Center Nav Links */}
                {['home', 'about', 'services', 'gallery', 'contact', 'privacy', 'terms', 'ethics', 'security'].includes(currentPage) && (
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center space-x-8 bg-white/60 dark:bg-white/5 backdrop-blur-xl px-8 py-3 rounded-full border border-gray-200 dark:border-white/10 shadow-sm transition-colors duration-500">
                        {["Home", "About", "Services", "Gallery", "Contact"].map((link) => (
                            <a 
                                key={link} 
                                href="#" 
                                onClick={(e) => { e.preventDefault(); setCurrentPage(link.toLowerCase()); }} 
                                className={`text-sm font-ui font-medium transition-colors ${currentPage === link.toLowerCase() ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-gray-700 dark:text-gray-300 hover:text-emerald-700 dark:hover:text-emerald-400'}`}
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                )}

                {/* Desktop Right Controls */}
                <div className="hidden md:flex items-center space-x-4">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:scale-110 transition-all duration-300"
                        title={darkMode ? "Light Mode" : "Dark Mode"}
                    >
                        {darkMode ? <i className="las la-sun text-xl"></i> : <i className="las la-moon text-xl"></i>}
                    </button>
                    <div className="w-px h-7 bg-gray-200 dark:bg-white/10"></div>
                    {user ? (
                        <button
                            onClick={() => setCurrentPage('dashboard')}
                            className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.4)] hover:shadow-[0_0_22px_rgba(16,185,129,0.7)] hover:scale-110 transition-all duration-300"
                            title="Open Dashboard"
                        >
                            <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName || user.email}&background=10b981&color=fff&size=100`} className="w-full h-full object-cover" alt="Profile" />
                            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-white dark:border-[#0a0a0a] rounded-full"></span>
                        </button>
                    ) : (
                        <>
                            <button onClick={() => setCurrentPage('login')} className="px-4 py-2.5 text-sm font-ui font-medium text-gray-800 dark:text-gray-200 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">
                                Log In
                            </button>
                            <button onClick={() => setCurrentPage('register')} className="px-6 py-2.5 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-200 text-white dark:text-gray-900 text-sm font-ui font-medium rounded-xl shadow-lg hover:shadow-[0_15px_30px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 transition-all flex items-center space-x-2">
                                <span>Get Started</span>
                                <i className="las la-rocket text-base"></i>
                            </button>
                        </>
                    )}
                </div>

                {/* Mobile Right: Profile + Hamburger */}
                <div className="flex md:hidden items-center space-x-3 z-10">
                    {/* Dark mode toggle on mobile */}
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300"
                    >
                        {darkMode ? <i className="las la-sun text-lg"></i> : <i className="las la-moon text-lg"></i>}
                    </button>

                    {/* Profile icon on mobile (if logged in) */}
                    {user && (
                        <button
                            onClick={() => { setCurrentPage('dashboard'); closeMenu(); }}
                            className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]"
                        >
                            <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName || user.email}&background=10b981&color=fff&size=80`} className="w-full h-full object-cover" alt="Profile" />
                            <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-400 border border-white dark:border-[#0a0a0a] rounded-full"></span>
                        </button>
                    )}

                    {/* Hamburger Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="w-10 h-10 rounded-xl flex flex-col items-center justify-center gap-1.5 bg-gray-100 dark:bg-white/10 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all duration-300 group"
                        aria-label="Toggle menu"
                    >
                        <span className={`block w-5 h-0.5 bg-gray-800 dark:bg-gray-200 rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`block w-5 h-0.5 bg-gray-800 dark:bg-gray-200 rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`}></span>
                        <span className={`block w-5 h-0.5 bg-gray-800 dark:bg-gray-200 rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="md:hidden overflow-hidden bg-white/95 dark:bg-[#0d0d0d]/95 backdrop-blur-2xl border-t border-gray-100 dark:border-white/10"
                    >
                        <div className="px-5 py-6 flex flex-col space-y-2">
                            {/* Nav Links */}
                            {['home', 'about', 'services', 'gallery', 'contact', 'privacy', 'terms', 'ethics', 'security'].includes(currentPage) && ["Home", "About", "Services", "Gallery", "Contact"].map((link) => (
                                <a
                                    key={link}
                                    href="#"
                                    onClick={(e) => { e.preventDefault(); setCurrentPage(link.toLowerCase()); closeMenu(); }}
                                    className={`flex items-center px-4 py-3.5 rounded-2xl font-ui font-semibold text-base transition-all ${currentPage === link.toLowerCase() ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' : 'text-gray-800 dark:text-gray-200 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-700 dark:hover:text-emerald-400'}`}
                                >
                                    <i className="las la-angle-right mr-3 text-emerald-500 text-sm"></i>
                                    {link}
                                </a>
                            ))}

                            {/* Divider */}
                            <div className="h-px bg-gray-100 dark:bg-white/10 my-2"></div>

                            {/* Auth buttons */}
                            {!user ? (
                                <div className="flex flex-col space-y-3 pt-1">
                                    <button
                                        onClick={() => { setCurrentPage('login'); closeMenu(); }}
                                        className="w-full py-3.5 rounded-2xl border-2 border-gray-200 dark:border-white/15 text-gray-800 dark:text-gray-200 font-ui font-semibold text-base hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-all"
                                    >
                                        Log In
                                    </button>
                                    <button
                                        onClick={() => { setCurrentPage('register'); closeMenu(); }}
                                        className="w-full py-3.5 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-emerald-500 dark:to-teal-600 text-white rounded-2xl font-ui font-semibold text-base shadow-lg hover:shadow-[0_15px_30px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-2"
                                    >
                                        <span>Get Started</span>
                                        <i className="las la-rocket text-lg"></i>
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => { setCurrentPage('dashboard'); closeMenu(); }}
                                    className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl font-ui font-semibold text-base shadow-lg flex items-center justify-center space-x-2"
                                >
                                    <i className="las la-tachometer-alt text-xl"></i>
                                    <span>My Dashboard</span>
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
        </>
    );
};


/* --- 3. Hero Section --- */
const Hero = ({ setCurrentPage, user }) => {
    return (
        <section className="relative pt-44 pb-32 md:pt-60 md:pb-48 overflow-hidden transition-colors duration-500">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 -left-64 w-[900px] h-[900px] bg-blue-200/50 dark:hidden rounded-full mix-blend-multiply filter blur-[120px] animate-blob"></div>
            <div className="absolute top-40 -right-64 w-[900px] h-[900px] bg-red-200/40 dark:hidden rounded-full mix-blend-multiply filter blur-[120px] animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-40 left-1/2 w-[900px] h-[900px] bg-violet-200/40 dark:hidden rounded-full mix-blend-multiply filter blur-[120px] animate-blob animation-delay-4000 transform -translate-x-1/2"></div>
            
            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                <FadeIn delay={0.1}>
                    <h1 className="text-[38px] md:text-[52px] font-heading font-semibold text-gray-900 dark:text-white tracking-tight leading-[1.2] mb-10 max-w-5xl mx-auto transition-colors duration-500 drop-shadow-sm">
                        From Heart to Mind to Strength—<br className="hidden md:block"/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-500 to-red-500 dark:from-blue-400 dark:via-red-400 dark:to-yellow-400 filter drop-shadow-[0_10px_20px_rgba(59,130,246,0.2)] dark:drop-shadow-[0_10px_20px_rgba(59,130,246,0.4)]">Your Signals, Our Insight.</span>
                    </h1>
                </FadeIn>
                <FadeIn delay={0.2}>
                    <p className="text-xl md:text-3xl text-gray-600 dark:text-gray-400 mb-16 max-w-4xl mx-auto leading-relaxed font-medium transition-colors duration-500">
                        A next-gen digital health platform bringing advanced diagnostics out of clinics and into your home. With seamless remote EEG, ECG, and EMG testing, we turn complex bio-signals into real-time insights—empowering you to track brain, heart, and muscle activity anytime, anywhere.
                    </p>
                </FadeIn>
                <FadeIn delay={0.3} className="flex flex-col sm:flex-row items-center justify-center">
                    {!user && (
                        <button onClick={() => setCurrentPage('register')} className="w-full sm:w-auto px-12 py-5 bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-emerald-500 dark:to-teal-600 text-white rounded-[20px] font-ui font-medium text-lg shadow-[0_20px_50px_-15px_rgba(59,130,246,0.6)] hover:shadow-[0_30px_60px_-15px_rgba(59,130,246,0.8)] hover:-translate-y-2 transition-all flex items-center justify-center space-x-3 group border border-blue-500/50">
                            <span>Start Your Neural Journey</span>
                            <i className="las la-long-arrow-alt-right text-3xl group-hover:translate-x-2 transition-transform"></i>
                        </button>
                    )}
                </FadeIn>

                <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
                    {[
                        { icon: "la-brain", gradient: "from-blue-600 to-indigo-700 dark:from-blue-400 dark:to-indigo-400", bgLight:"bg-blue-50 dark:bg-blue-900/30", custom: false },
                        { icon: "la-heartbeat", gradient: "from-red-500 to-rose-600 dark:from-red-400 dark:to-rose-400", bgLight:"bg-red-50 dark:bg-red-900/30", custom: false },
                        { icon: null, gradient: "from-orange-500 to-amber-600", bgLight:"bg-orange-50 dark:bg-amber-900/30", custom: true }
                    ].map((item, i) => (
                        <motion.div key={i} animate={{ y: [0, -15, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }} className="flex flex-col items-center gap-6 group">
                            <div className={`w-24 h-24 md:w-32 md:h-32 rounded-[35px] ${item.bgLight} border-2 border-white/50 dark:border-white/5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] group-hover:shadow-[0_30px_60px_-15px_rgba(251,146,60,0.35)] backdrop-blur-xl flex items-center justify-center group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500`}>
                                {item.custom ? (
                                    /* Premium Anatomical Body SVG */
                                    <svg viewBox="0 0 100 160" className="w-9 h-14 md:w-11 md:h-16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <defs>
                                            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#fb923c"/>
                                                <stop offset="60%" stopColor="#f97316"/>
                                                <stop offset="100%" stopColor="#c2410c"/>
                                            </linearGradient>
                                            <linearGradient id="bodyGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                                                <stop offset="0%" stopColor="#fdba74" stopOpacity="0.9"/>
                                                <stop offset="100%" stopColor="#f97316" stopOpacity="0.3"/>
                                            </linearGradient>
                                        </defs>
                                        {/* Head */}
                                        <ellipse cx="50" cy="14" rx="12" ry="13" fill="url(#bodyGrad)"/>
                                        {/* Neck */}
                                        <rect x="44" y="25" width="12" height="9" rx="3" fill="url(#bodyGrad)"/>
                                        {/* Torso / chest */}
                                        <path d="M22 34 C22 32 28 30 50 30 C72 30 78 32 78 34 L76 80 C76 84 72 86 68 86 L32 86 C28 86 24 84 24 80 Z" fill="url(#bodyGrad)"/>
                                        {/* Left shoulder bump */}
                                        <ellipse cx="20" cy="36" rx="8" ry="7" fill="url(#bodyGrad)"/>
                                        {/* Right shoulder bump */}
                                        <ellipse cx="80" cy="36" rx="8" ry="7" fill="url(#bodyGrad)"/>
                                        {/* Left upper arm */}
                                        <path d="M13 40 C10 44 9 52 10 60 C11 64 14 66 17 65 L22 63 C23 56 22 46 20 40 Z" fill="url(#bodyGrad)"/>
                                        {/* Right upper arm */}
                                        <path d="M87 40 C90 44 91 52 90 60 C89 64 86 66 83 65 L78 63 C77 56 78 46 80 40 Z" fill="url(#bodyGrad)"/>
                                        {/* Left forearm */}
                                        <path d="M11 63 C9 68 9 76 11 82 C12 85 15 86 17 85 L21 83 C22 77 21 69 19 63 Z" fill="url(#bodyGrad)"/>
                                        {/* Right forearm */}
                                        <path d="M89 63 C91 68 91 76 89 82 C88 85 85 86 83 85 L79 83 C78 77 79 69 81 63 Z" fill="url(#bodyGrad)"/>
                                        {/* Left hand */}
                                        <ellipse cx="14" cy="88" rx="6" ry="7" fill="url(#bodyGrad)"/>
                                        {/* Right hand */}
                                        <ellipse cx="86" cy="88" rx="6" ry="7" fill="url(#bodyGrad)"/>
                                        {/* Pelvis */}
                                        <path d="M28 84 C26 88 26 92 30 94 L70 94 C74 92 74 88 72 84 Z" fill="url(#bodyGrad)"/>
                                        {/* Left thigh */}
                                        <path d="M30 92 C27 98 26 110 28 120 C29 124 33 126 37 124 L41 122 C42 112 42 100 40 92 Z" fill="url(#bodyGrad)"/>
                                        {/* Right thigh */}
                                        <path d="M70 92 C73 98 74 110 72 120 C71 124 67 126 63 124 L59 122 C58 112 58 100 60 92 Z" fill="url(#bodyGrad)"/>
                                        {/* Left shin */}
                                        <path d="M29 120 C27 128 28 138 30 145 C31 148 35 149 38 147 L41 144 C42 137 42 127 40 120 Z" fill="url(#bodyGrad)"/>
                                        {/* Right shin */}
                                        <path d="M71 120 C73 128 72 138 70 145 C69 148 65 149 62 147 L59 144 C58 137 58 127 60 120 Z" fill="url(#bodyGrad)"/>
                                        {/* Left foot */}
                                        <ellipse cx="34" cy="151" rx="9" ry="5" fill="url(#bodyGrad)"/>
                                        {/* Right foot */}
                                        <ellipse cx="66" cy="151" rx="9" ry="5" fill="url(#bodyGrad)"/>

                                        {/* Muscle definition lines - chest */}
                                        <line x1="50" y1="31" x2="50" y2="60" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.25"/>
                                        <path d="M35 44 Q50 48 65 44" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                                        <path d="M32 56 Q50 60 68 56" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                                        {/* Abs lines */}
                                        <path d="M40 64 Q50 66 60 64" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                                        <path d="M39 72 Q50 74 61 72" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                                    </svg>
                                ) : (
                                    <i className={`las ${item.icon} text-6xl text-transparent bg-clip-text bg-gradient-to-br ${item.gradient}`}></i>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* --- 4. Ecosystem  --- */
const Ecosystem = () => {
    const cards = [
        { 
            title: "Cognitive Neuroscience", 
            desc: "Advanced EEG pattern recognition mapped to distinct mental states, memory consolidation, and deep cognitive flow cycles.", 
            gradient: "from-blue-600 to-indigo-700 dark:from-blue-400 dark:to-indigo-400", bgLight: "bg-blue-50 dark:bg-blue-500/10", glow: "hover:shadow-[0_30px_60px_-15px_rgba(59,130,246,0.4)] dark:hover:shadow-[0_30px_60px_-15px_rgba(59,130,246,0.3)]", borderGlow: "hover:border-blue-500/50 dark:hover:border-blue-500/50",
            renderIcon: () => (
                 <div className="relative w-full h-full flex items-center justify-center">
                      {/* Active Neurons Firing */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                          <span className="absolute top-3 left-3 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" style={{animationDuration: '1s'}}></span>
                          <span className="absolute bottom-3 right-3 w-2 h-2 bg-teal-400 rounded-full animate-ping" style={{animationDuration: '1.2s', animationDelay: '0.2s'}}></span>
                          <span className="absolute top-5 right-2 w-1 h-1 bg-cyan-400 rounded-full animate-ping" style={{animationDuration: '0.8s', animationDelay: '0.5s'}}></span>
                          {/* Firing connections */}
                          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" stroke="currentColor" fill="none" strokeWidth="2">
                              <path className="neuron-line text-blue-400/50 dark:text-blue-400/50" d="M50 50 Q 20 20 10 30" />
                              <path className="neuron-line text-indigo-400/50 dark:text-indigo-400/50" d="M50 50 Q 80 10 90 20" style={{animationDelay: '0.3s'}} />
                              <path className="neuron-line text-blue-400/50 dark:text-blue-400/50" d="M50 50 Q 80 80 70 90" style={{animationDelay: '0.1s'}} />
                              <path className="neuron-line text-indigo-400/50 dark:text-indigo-400/50" d="M50 50 Q 20 80 10 70" style={{animationDelay: '0.4s'}} />
                          </svg>
                      </div>
                      <i className="las la-brain text-5xl text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-indigo-700 dark:from-emerald-400 dark:to-teal-400 relative z-10 transform group-hover:scale-110 transition-transform duration-300"></i>
                 </div>
            )
        },
        { 
            title: "Motor Neuroscience", 
            desc: "EMG-based neuromuscular analysis capturing the brain-to-muscle signaling chain and predicting movement intent before execution.", 
            gradient: "from-red-500 to-rose-600 dark:from-red-400 dark:to-rose-400", bgLight: "bg-red-50 dark:bg-red-500/10", glow: "hover:shadow-[0_30px_60px_-15px_rgba(239,68,68,0.4)] dark:hover:shadow-[0_30px_60px_-15px_rgba(239,68,68,0.3)]", borderGlow: "hover:border-red-500/50 dark:hover:border-red-500/50",
            renderIcon: () => (
                 <div className="relative w-full h-full flex items-center justify-center">
                      {/* Default Heart Icon */}
                      <i className="las la-heartbeat text-5xl text-transparent bg-clip-text bg-gradient-to-br from-red-500 to-rose-600 dark:from-orange-400 dark:to-rose-400 absolute transition-all duration-500 opacity-100 group-hover:opacity-0 group-hover:scale-50 z-10"></i>
                      
                      {/* Hover Moving EKG Line */}
                      <svg className="w-12 h-12 absolute z-20 text-red-500 dark:text-red-400 opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-125 transition-all duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                           <path d="M1 12h4l3 -9l5 18l3 -9h7" className="stroke-dash-animate" style={{ strokeDasharray: '40', strokeDashoffset: '40' }} />
                      </svg>
                 </div>
            )
        },
        { 
            title: "Sensory Neuroscience", 
            desc: "Zero-wearable computer vision analyzing proprioceptive feedback, sensory integration, and body-position awareness in real-time.", 
            gradient: "from-violet-500 to-purple-600 dark:from-yellow-400 dark:to-amber-500", bgLight: "bg-violet-50 dark:bg-yellow-500/10", glow: "hover:shadow-[0_30px_60px_-15px_rgba(139,92,246,0.4)] dark:hover:shadow-[0_30px_60px_-15px_rgba(250,204,21,0.3)]", borderGlow: "hover:border-violet-500/50 dark:hover:border-yellow-500/50",
            renderIcon: () => (
                 <div className="relative w-full h-full flex items-center justify-center">
                      {/* Premium Anatomical Body SVG */}
                      <svg viewBox="0 0 100 160" className="w-9 h-14 relative z-10 transform group-hover:scale-110 transition-transform duration-300" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                              <linearGradient id="bodyGradCard" x1="0%" y1="0%" x2="100%" y2="100%">
                                  <stop offset="0%" stopColor="#fb923c"/>
                                  <stop offset="60%" stopColor="#f97316"/>
                                  <stop offset="100%" stopColor="#c2410c"/>
                              </linearGradient>
                          </defs>
                          {/* Head */}
                          <ellipse cx="50" cy="14" rx="12" ry="13" fill="url(#bodyGradCard)"/>
                          {/* Neck */}
                          <rect x="44" y="25" width="12" height="9" rx="3" fill="url(#bodyGradCard)"/>
                          {/* Torso */}
                          <path d="M22 34 C22 32 28 30 50 30 C72 30 78 32 78 34 L76 80 C76 84 72 86 68 86 L32 86 C28 86 24 84 24 80 Z" fill="url(#bodyGradCard)"/>
                          {/* Left shoulder */}
                          <ellipse cx="20" cy="36" rx="8" ry="7" fill="url(#bodyGradCard)"/>
                          {/* Right shoulder */}
                          <ellipse cx="80" cy="36" rx="8" ry="7" fill="url(#bodyGradCard)"/>
                          {/* Left upper arm */}
                          <path d="M13 40 C10 44 9 52 10 60 C11 64 14 66 17 65 L22 63 C23 56 22 46 20 40 Z" fill="url(#bodyGradCard)"/>
                          {/* Right upper arm */}
                          <path d="M87 40 C90 44 91 52 90 60 C89 64 86 66 83 65 L78 63 C77 56 78 46 80 40 Z" fill="url(#bodyGradCard)"/>
                          {/* Left forearm */}
                          <path d="M11 63 C9 68 9 76 11 82 C12 85 15 86 17 85 L21 83 C22 77 21 69 19 63 Z" fill="url(#bodyGradCard)"/>
                          {/* Right forearm */}
                          <path d="M89 63 C91 68 91 76 89 82 C88 85 85 86 83 85 L79 83 C78 77 79 69 81 63 Z" fill="url(#bodyGradCard)"/>
                          {/* Left hand */}
                          <ellipse cx="14" cy="88" rx="6" ry="7" fill="url(#bodyGradCard)"/>
                          {/* Right hand */}
                          <ellipse cx="86" cy="88" rx="6" ry="7" fill="url(#bodyGradCard)"/>
                          {/* Pelvis */}
                          <path d="M28 84 C26 88 26 92 30 94 L70 94 C74 92 74 88 72 84 Z" fill="url(#bodyGradCard)"/>
                          {/* Left thigh */}
                          <path d="M30 92 C27 98 26 110 28 120 C29 124 33 126 37 124 L41 122 C42 112 42 100 40 92 Z" fill="url(#bodyGradCard)"/>
                          {/* Right thigh */}
                          <path d="M70 92 C73 98 74 110 72 120 C71 124 67 126 63 124 L59 122 C58 112 58 100 60 92 Z" fill="url(#bodyGradCard)"/>
                          {/* Left shin */}
                          <path d="M29 120 C27 128 28 138 30 145 C31 148 35 149 38 147 L41 144 C42 137 42 127 40 120 Z" fill="url(#bodyGradCard)"/>
                          {/* Right shin */}
                          <path d="M71 120 C73 128 72 138 70 145 C69 148 65 149 62 147 L59 144 C58 137 58 127 60 120 Z" fill="url(#bodyGradCard)"/>
                          {/* Left foot */}
                          <ellipse cx="34" cy="151" rx="9" ry="5" fill="url(#bodyGradCard)"/>
                          {/* Right foot */}
                          <ellipse cx="66" cy="151" rx="9" ry="5" fill="url(#bodyGradCard)"/>
                          {/* Muscle lines - now with pulse class */}
                          <line className="muscle-line" x1="50" y1="31" x2="50" y2="60" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.2"/>
                          <path className="muscle-line" d="M35 44 Q50 48 65 44" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                          <path className="muscle-line" d="M32 56 Q50 60 68 56" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                          <path className="muscle-line" d="M40 64 Q50 66 60 64" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                          <path className="muscle-line" d="M39 72 Q50 74 61 72" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>

                          {/* Spine signal dots travelling down */}
                          <circle className="spine-dot" cx="50" cy="32" r="3" fill="white" opacity="0"/>
                          <circle className="spine-dot" cx="50" cy="32" r="3" fill="white" opacity="0"/>
                          <circle className="spine-dot" cx="50" cy="32" r="3" fill="white" opacity="0"/>

                          {/* Body scan sweep line */}
                          <rect className="body-scan-line" x="10" y="5" width="80" height="3" rx="1.5"
                              fill="url(#scanGrad)" opacity="0"/>
                          <defs>
                              <linearGradient id="scanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                  <stop offset="0%" stopColor="white" stopOpacity="0"/>
                                  <stop offset="50%" stopColor="white" stopOpacity="0.85"/>
                                  <stop offset="100%" stopColor="white" stopOpacity="0"/>
                              </linearGradient>
                          </defs>
                      </svg>
                 </div>
            )
        }
    ];

    return (
        <section id="overview" className="relative py-40 border-t border-gray-200 dark:border-white/10 transition-colors duration-500">
            {/* Darker contrast backdrop layer */}
            <div className="absolute inset-0 bg-gray-50/50 dark:bg-[#0a0a0a]"></div>
            
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-28">
                    <FadeIn>
                        <h2 className="text-[28px] md:text-[32px] font-heading font-semibold text-gray-900 dark:text-white mb-8 drop-shadow-sm transition-colors duration-500">The Three Pillars of Neuroscience</h2>
                        <p className="text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto font-medium transition-colors duration-500 leading-relaxed">Three core neuroscientific domains working in synchrony to decode how the human brain perceives, processes, and responds to the world.</p>
                    </FadeIn>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {cards.map((card, i) => (
                        <FadeIn key={i} delay={i * 0.15}>
                            <motion.div whileHover={{ y: -15 }} className={`p-12 bg-white/90 dark:bg-[#151515]/90 backdrop-blur-2xl rounded-[40px] border-2 border-gray-100 dark:border-white/5 shadow-[0_15px_40px_rgb(0,0,0,0.06)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.4)] transition-all duration-500 group ${card.glow} ${card.borderGlow}`}>
                                <div className={`w-24 h-24 rounded-3xl ${card.bgLight} flex items-center justify-center mb-10 border border-white/50 dark:border-white/10 shadow-inner overflow-hidden relative`}>
                                    <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${card.gradient}`}></div>
                                    {card.renderIcon()}
                                </div>
                                <h3 className="text-2xl font-heading font-semibold text-gray-900 dark:text-white mb-6 transition-colors duration-500">{card.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 text-xl leading-relaxed font-medium transition-colors duration-500">{card.desc}</p>
                            </motion.div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* --- 5. Projects Showcase --- */
const ProjectsShowcase = ({ setCurrentPage, user }) => {
    const projects = [
        {
            title: "BrainWave Analyzer",
            subtitle: "Cognitive Neural Mapping",
            desc: "A non-invasive EEG-powered system that translates live brainwave frequencies — alpha, beta, theta, delta — into rich cognitive state maps, enabling real-time stress detection, focus tracking, and mental fatigue alerts.",
            imagePath: "./assets/brainwave_hd.png",
            features: ["Brainwave frequency analysis", "Cognitive load detection", "Real-time neural feedback"],
            gradient: "from-blue-600 to-indigo-700 dark:from-blue-400 dark:to-indigo-400",
            glowColor: "rgba(59,130,246,0.4)",
            darkGlow: "rgba(59,130,246,0.4)",
            icon: "la-brain",
            reverse: false
        },
        {
            title: "NeuroPulseAI",
            subtitle: "Neuromuscular Intelligence",
            desc: "Capturing electromyographic signals from peripheral motor neurons before muscle contraction occurs. Our system decodes neuromuscular communication for rehabilitation therapy, prosthetic control, and elite sports performance.",
            imagePath: "./assets/ecg_testing_hd.png",
            features: ["Motor neuron signal decoding", "Muscle fatigue prediction", "Neuromotor rehabilitation"],
            gradient: "from-red-500 to-rose-600 dark:from-red-400 dark:to-rose-500",
            glowColor: "rgba(239,68,68,0.4)",
            darkGlow: "rgba(239,68,68,0.4)",
            icon: "la-heartbeat",
            reverse: true
        },
        {
            title: "CogniScan AI",
            subtitle: "Sensory Integration Engine",
            desc: "Leveraging computer vision and sensory neuroscience principles to analyze proprioception, vestibular balance, and kinesthetic awareness — providing real-time postural corrections without any physical sensors or wearables.",
            imagePath: "./assets/emg_test_hd.png",
            features: ["Proprioception analysis", "Vestibular balance mapping", "Sensory integration feedback"],
            gradient: "from-violet-500 to-purple-600 dark:from-yellow-400 dark:to-amber-500",
            glowColor: "rgba(139,92,246,0.4)",
            darkGlow: "rgba(250,204,21,0.4)",
            icon: "la-eye",
            customIcon: true,
            reverse: false
        }
    ];

    return (
        <section id="projects" className="py-40 bg-white/50 dark:bg-transparent transition-colors duration-500">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-32">
                    <FadeIn>
                        <h2 className="text-[28px] md:text-[32px] font-heading font-semibold text-gray-900 dark:text-white mb-8 drop-shadow-sm transition-colors duration-500">Neuroscience in Action</h2>
                        <p className="text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto font-medium transition-colors duration-500">Real-world applications where cutting-edge brain research meets transformative technology.</p>
                    </FadeIn>
                </div>
                
                <div className="space-y-48">
                    {projects.map((proj, i) => (
                        <FadeIn key={i} direction={proj.reverse ? "left" : "right"}>
                            <div className={`flex flex-col ${proj.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 lg:gap-28 group`}>
                                <div className="w-full lg:w-1/2 relative">
                                    {/* Massive Ambient Image Glow */}
                                    <div className={`absolute inset-0 bg-gradient-to-tr ${proj.gradient} rounded-[40px] opacity-30 blur-[80px] transform group-hover:scale-110 transition-all duration-700`}></div>
                                    <div className={`relative rounded-[40px] overflow-hidden shadow-[0_20px_50px_-10px_rgb(0,0,0,0.15)] dark:shadow-[0_20px_50px_-10px_rgb(0,0,0,0.5)] border-2 border-gray-100 dark:border-white/10 bg-[#111111] group-hover:shadow-[0_30px_80px_-15px_${proj.glowColor}] dark:group-hover:shadow-[0_30px_80px_-15px_${proj.darkGlow}] group-hover:border-blue-500/50 transition-all duration-500 z-10`}>
                                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#050505] to-transparent z-10 pointer-events-none"></div>
                                        <img src={proj.imagePath} alt={proj.title} className="w-full h-[550px] object-cover object-center transform group-hover:scale-105 transition-transform duration-[1.5s] ease-out opacity-95 group-hover:opacity-100" />
                                        

                                    </div>
                                    
                                    <div className={`absolute ${proj.reverse ? '-left-10' : '-right-10'} -top-10 w-32 h-32 bg-white dark:bg-[#1f1f1f] rounded-[30px] shadow-2xl dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-2 border-gray-100 dark:border-white/10 flex items-center justify-center z-30 transform group-hover:-translate-y-4 transition-all duration-500`}>
                                        {proj.customIcon ? (
                                            <svg viewBox="0 0 100 160" className="w-12 h-20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <defs>
                                                    <linearGradient id={`bodyGradProj-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                                        <stop offset="0%" stopColor="#fb923c"/>
                                                        <stop offset="60%" stopColor="#f97316"/>
                                                        <stop offset="100%" stopColor="#c2410c"/>
                                                    </linearGradient>
                                                </defs>
                                                <ellipse cx="50" cy="14" rx="12" ry="13" fill={`url(#bodyGradProj-${i})`}/>
                                                <rect x="44" y="25" width="12" height="9" rx="3" fill={`url(#bodyGradProj-${i})`}/>
                                                <path d="M22 34 C22 32 28 30 50 30 C72 30 78 32 78 34 L76 80 C76 84 72 86 68 86 L32 86 C28 86 24 84 24 80 Z" fill={`url(#bodyGradProj-${i})`}/>
                                                <ellipse cx="20" cy="36" rx="8" ry="7" fill={`url(#bodyGradProj-${i})`}/>
                                                <ellipse cx="80" cy="36" rx="8" ry="7" fill={`url(#bodyGradProj-${i})`}/>
                                                <path d="M13 40 C10 44 9 52 10 60 C11 64 14 66 17 65 L22 63 C23 56 22 46 20 40 Z" fill={`url(#bodyGradProj-${i})`}/>
                                                <path d="M87 40 C90 44 91 52 90 60 C89 64 86 66 83 65 L78 63 C77 56 78 46 80 40 Z" fill={`url(#bodyGradProj-${i})`}/>
                                                <path d="M11 63 C9 68 9 76 11 82 C12 85 15 86 17 85 L21 83 C22 77 21 69 19 63 Z" fill={`url(#bodyGradProj-${i})`}/>
                                                <path d="M89 63 C91 68 91 76 89 82 C88 85 85 86 83 85 L79 83 C78 77 79 69 81 63 Z" fill={`url(#bodyGradProj-${i})`}/>
                                                <ellipse cx="14" cy="88" rx="6" ry="7" fill={`url(#bodyGradProj-${i})`}/>
                                                <ellipse cx="86" cy="88" rx="6" ry="7" fill={`url(#bodyGradProj-${i})`}/>
                                                <path d="M28 84 C26 88 26 92 30 94 L70 94 C74 92 74 88 72 84 Z" fill={`url(#bodyGradProj-${i})`}/>
                                                <path d="M30 92 C27 98 26 110 28 120 C29 124 33 126 37 124 L41 122 C42 112 42 100 40 92 Z" fill={`url(#bodyGradProj-${i})`}/>
                                                <path d="M70 92 C73 98 74 110 72 120 C71 124 67 126 63 124 L59 122 C58 112 58 100 60 92 Z" fill={`url(#bodyGradProj-${i})`}/>
                                                <path d="M29 120 C27 128 28 138 30 145 C31 148 35 149 38 147 L41 144 C42 137 42 127 40 120 Z" fill={`url(#bodyGradProj-${i})`}/>
                                                <path d="M71 120 C73 128 72 138 70 145 C69 148 65 149 62 147 L59 144 C58 137 58 127 60 120 Z" fill={`url(#bodyGradProj-${i})`}/>
                                                <line x1="50" y1="31" x2="50" y2="60" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.25"/>
                                                <path d="M35 44 Q50 48 65 44" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                                                <path d="M32 56 Q50 60 68 56" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                                                <path d="M40 64 Q50 66 60 64" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                                                <path d="M39 72 Q50 74 61 72" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
                                            </svg>
                                        ) : (
                                            <i className={`las ${proj.icon} text-7xl text-transparent bg-clip-text bg-gradient-to-br ${proj.gradient}`}></i>
                                        )}
                                    </div>
                                </div>
                                <div className="w-full lg:w-1/2">
                                    <h3 className="text-2xl md:text-3xl font-heading font-semibold text-gray-900 dark:text-white mb-10 leading-[1.2] transition-colors duration-500">
                                        {proj.title}
                                    </h3>
                                    <p className="text-2xl text-gray-600 dark:text-gray-400 leading-relaxed font-medium mb-14 transition-colors duration-500">
                                        {proj.desc}
                                    </p>
                                    
                                    <button onClick={() => setCurrentPage(user ? 'dashboard' : 'register')} className={`group flex items-center space-x-5 bg-white dark:bg-[#151515] border-2 border-gray-200 dark:border-white/10 px-10 py-5 rounded-[20px] shadow-lg hover:border-emerald-500 dark:hover:border-blue-500/50 dark:hover:bg-white/5 hover:shadow-[0_20px_50px_-15px_${proj.glowColor}] dark:hover:shadow-[0_20px_50px_-15px_${proj.darkGlow}] hover:-translate-y-2 transition-all duration-300`}>
                                        <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${proj.gradient} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                                            <i className="las la-arrow-right text-3xl"></i>
                                        </div>
                                        <span className="font-ui font-medium text-gray-900 dark:text-white text-lg transition-colors duration-500">Explore Architecture</span>
                                    </button>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

/* --- 6. Auth Layout --- */
const AuthLayout = ({ children, title, subtitle, bgGradient }) => (
    <div className="min-h-screen w-full flex bg-white dark:bg-[#050505] overflow-hidden relative selection:bg-blue-500 selection:text-white transition-colors duration-500 z-50">
        <div className={`hidden lg:flex w-1/2 relative p-16 flex-col justify-between ${bgGradient}`}>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/microbial-mat.png')] opacity-30 mix-blend-overlay"></div>
            
            <a href="#" className="relative z-10 flex items-center space-x-4 text-white">
                <i className="las la-brain text-5xl"></i>
                <span className="text-4xl font-special font-bold tracking-tight">NeuroVerseAI</span>
            </a>

            <div className="relative z-10 w-full max-w-xl">
                <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="bg-white/10 backdrop-blur-3xl border-2 border-white/20 p-12 rounded-[40px] shadow-2xl">
                    <i className="las la-quote-left text-5xl text-white/50 mb-8"></i>
                    <p className="text-[28px] md:text-[32px] text-white font-special font-bold leading-tight mb-10">
                        "The most profound technologies are those that disappear. They weave themselves into the fabric of everyday life."
                    </p>
                    <div className="flex items-center space-x-6">
                        <div className="w-16 h-16 bg-blue-500/40 border border-emerald-400/50 rounded-full flex items-center justify-center backdrop-blur-xl shrink-0">
                            <i className="las la-bolt text-3xl text-white"></i>
                        </div>
                        <div>
                            <p className="text-white font-black text-xl mb-1">System Active</p>
                            <p className="text-emerald-100 text-base font-medium">Synchronizing external endpoints...</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center p-10 relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/40 via-white to-white dark:from-emerald-900/20 dark:via-[#050505] dark:to-[#050505] lg:hidden transition-colors duration-500"></div>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md relative z-10">
                <div className="mb-14">
                    <h2 className="text-[28px] md:text-[32px] font-heading font-semibold text-gray-900 dark:text-white mb-4 transition-colors duration-500 leading-tight">{title}</h2>
                    <p className="text-gray-600 dark:text-gray-400 text-xl font-medium transition-colors duration-500">{subtitle}</p>
                </div>
                {children}
            </motion.div>
        </div>
    </div>
);

const FloatingInput = ({ icon, type, label, value, onChange }) => {
    return (
        <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                <i className={`las ${icon} text-3xl text-gray-400 dark:text-gray-500 group-focus-within:text-emerald-600 dark:group-focus-within:text-emerald-400 transition-colors`}></i>
            </div>
            <input type={type} placeholder=" " value={value} onChange={onChange} className="block w-full pl-16 pr-6 py-5 bg-gray-50/50 dark:bg-white/5 border-2 border-gray-200 dark:border-white/10 rounded-2xl text-gray-900 dark:text-white focus:bg-white dark:focus:bg-[#111] focus:border-emerald-600 dark:focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all duration-300 peer font-bold text-lg shadow-inner dark:shadow-none" required />
            <label className="absolute text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-5 scale-75 top-3 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-3 peer-focus:scale-75 peer-focus:-translate-y-5 left-14 peer-focus:text-emerald-600 dark:peer-focus:text-emerald-400 font-extrabold tracking-widest pointer-events-none uppercase text-xs">
                {label}
            </label>
        </div>
    );
};

const OAuthSection = ({ text, onOAuthSubmit }) => (
    <div className="mt-8">
        <div className="relative">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200 dark:border-white/10 transition-colors"></div>
            </div>
            <div className="relative flex justify-center text-sm font-black tracking-widest uppercase">
                <span className="px-5 bg-white dark:bg-[#050505] text-gray-400 transition-colors">Or continue with</span>
            </div>
        </div>

        <button type="button" onClick={onOAuthSubmit} className="w-full mt-6 py-4 px-6 border-2 border-gray-200 dark:border-white/10 rounded-2xl flex items-center justify-center text-lg font-ui font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5 hover:border-emerald-500 dark:hover:border-blue-500/50 hover:shadow-[0_10px_20px_-5px_rgba(16,185,129,0.15)] transition-all duration-300">
            <svg className="w-6 h-6 mr-4" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            {text}
        </button>
    </div>
);

const saveUserToFirestore = async (userObj, extraData = {}) => {
    try {
        const api = window.firebaseAPI;
        if (!api || !api.db) return;
        const userRef = api.doc(api.db, "users", userObj.uid);
        const userSnap = await api.getDoc(userRef);
        
        if (!userSnap.exists()) {
            await api.setDoc(userRef, {
                uid: userObj.uid,
                name: userObj.displayName || extraData.name || "Agent",
                email: userObj.email,
                photoURL: userObj.photoURL || "",
                createdAt: api.serverTimestamp(),
                lastLogin: api.serverTimestamp(),
                synapseHealth: "98.2%",
                avgHeartRate: "64 BPM"
            });
        } else {
            await api.setDoc(userRef, { lastLogin: api.serverTimestamp() }, { merge: true });
        }
    } catch (e) {
        console.error("Firestore Error:", e);
    }
};

const Login = ({ setCurrentPage }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            if (window.firebaseAPI) {
                const res = await window.firebaseAPI.signInWithEmailAndPassword(window.firebaseAPI.auth, email, password);
                await saveUserToFirestore(res.user);
                setCurrentPage('home');
            }
        } catch (err) {
            setError(err.message.replace('Firebase: ', ''));
        }
    };

    const handleGoogleProvider = async () => {
        try {
            if (window.firebaseAPI) {
                const res = await window.firebaseAPI.signInWithPopup(window.firebaseAPI.auth, window.firebaseAPI.googleProvider);
                await saveUserToFirestore(res.user);
                setCurrentPage('home');
            }
        } catch (err) {
            if (err.code === 'auth/unauthorized-domain' || err.message.includes('unauthorized-domain')) {
                setError("Google Auth Error! This happens locally because of your URL. Look up at your browser search bar: change '127.0.0.1' to 'localhost' and press Enter to fix this.");
            } else {
                setError(err.message.replace('Firebase: ', ''));
            }
        }
    };

    return (
        <AuthLayout title="Welcome back" subtitle="Enter your credentials to access your neural command center." bgGradient="bg-gradient-to-br from-teal-700 via-emerald-800 to-green-950">
            {error && <div className="p-4 mb-8 text-sm text-red-800 bg-red-100 dark:bg-rose-900/30 dark:text-rose-200 border border-red-200 dark:border-rose-800 rounded-xl font-bold">{error}</div>}
            <form className="space-y-8" onSubmit={handleLogin}>
                <FloatingInput icon="la-envelope" type="email" label="Email Address" value={email} onChange={e => setEmail(e.target.value)} />
                <FloatingInput icon="la-lock" type="password" label="Password" value={password} onChange={e => setPassword(e.target.value)} />
                
                <div className="flex items-center justify-between mt-6">
                    <label className="flex items-center space-x-3 cursor-pointer group">
                        <input type="checkbox" className="w-6 h-6 rounded border-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-emerald-600 focus:ring-emerald-600 transition-colors" />
                        <span className="text-base font-bold text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Remember me</span>
                    </label>
                    <a href="#" className="text-base font-black text-emerald-600 dark:text-emerald-400 hover:text-blue-800 dark:hover:text-emerald-300 hover:underline transition-all">Forgot password?</a>
                </div>

                <button type="submit" className="w-full py-5 mt-10 bg-gradient-to-r from-gray-900 to-gray-800 dark:from-white dark:to-gray-200 text-white dark:text-gray-900 font-ui font-medium text-xl rounded-2xl hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.4)] dark:hover:shadow-[0_20px_40px_-15px_rgba(255,255,255,0.3)] hover:-translate-y-1 transition-all flex justify-center items-center space-x-3 border-2 border-transparent">
                    <span>Sign In</span>
                    <i className="las la-arrow-right text-2xl"></i>
                </button>

                <OAuthSection text="Sign In with Google" onOAuthSubmit={handleGoogleProvider} />

                <p className="text-center mt-12 text-gray-600 dark:text-gray-400 font-bold text-lg transition-colors duration-500">
                    Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('register');}} className="text-emerald-600 dark:text-emerald-400 font-black hover:underline transition-colors hover:text-blue-800 dark:hover:text-emerald-300">Register now</a>
                </p>
            </form>
        </AuthLayout>
    );
};

const Register = ({ setCurrentPage }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            if (window.firebaseAPI) {
                const res = await window.firebaseAPI.createUserWithEmailAndPassword(window.firebaseAPI.auth, email, password);
                await saveUserToFirestore(res.user, { name });
                setCurrentPage('home');
            }
        } catch (err) {
            setError(err.message.replace('Firebase: ', ''));
        }
    };

    const handleGoogleProvider = async () => {
        try {
            if (window.firebaseAPI) {
                const res = await window.firebaseAPI.signInWithPopup(window.firebaseAPI.auth, window.firebaseAPI.googleProvider);
                await saveUserToFirestore(res.user);
                setCurrentPage('home');
            }
        } catch (err) {
            if (err.code === 'auth/unauthorized-domain' || err.message.includes('unauthorized-domain')) {
                setError("Google Auth Error! This happens locally because of your URL. Look up at your browser search bar: change '127.0.0.1' to 'localhost' and press Enter to fix this.");
            } else {
                setError(err.message.replace('Firebase: ', ''));
            }
        }
    };

    return (
        <AuthLayout title="Initialize Account" subtitle="Join a community of neuroscientists and researchers pushing the boundaries of the human mind." bgGradient="bg-gradient-to-br from-amber-600 via-orange-700 to-rose-950">
            {error && <div className="p-4 mb-8 text-sm text-red-800 bg-red-100 dark:bg-rose-900/30 dark:text-rose-200 border border-red-200 dark:border-rose-800 rounded-xl font-bold">{error}</div>}
            <form className="space-y-6" onSubmit={handleSignup}>
                <FloatingInput icon="la-user" type="text" label="Full Name" value={name} onChange={e => setName(e.target.value)} />
                <FloatingInput icon="la-envelope" type="email" label="Email Address" value={email} onChange={e => setEmail(e.target.value)} />
                <FloatingInput icon="la-lock" type="password" label="Create Password" value={password} onChange={e => setPassword(e.target.value)} />
                
                <button type="submit" className="w-full py-5 mt-10 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-ui font-medium text-xl rounded-2xl shadow-[0_20px_50px_-15px_rgba(16,185,129,0.5)] hover:shadow-[0_30px_60px_-15px_rgba(16,185,129,0.7)] hover:border-emerald-400 hover:-translate-y-1 transition-all flex justify-center items-center space-x-3 border-2 border-transparent">
                    <span>Create Account</span>
                    <i className="las la-user-plus text-2xl"></i>
                </button>

                <OAuthSection text="Sign Up with Google" onOAuthSubmit={handleGoogleProvider} />

                <p className="text-center mt-12 text-gray-600 dark:text-gray-400 font-bold text-lg transition-colors duration-500">
                    Already part of the ecosystem? <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('login');}} className="text-orange-600 dark:text-red-500 font-black hover:underline hover:text-orange-800 dark:hover:text-orange-400 transition-colors">Sign in</a>
                </p>
            </form>
        </AuthLayout>
    );
};

const MainWebsite = ({ setCurrentPage, setNavbarScrolled, user }) => {
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setNavbarScrolled(true);
            } else {
                setNavbarScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        // Initial check
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, [setNavbarScrolled]);

    return (
        <div className="w-full">
            <Hero setCurrentPage={setCurrentPage} user={user} />
            <Ecosystem />
            <ProjectsShowcase setCurrentPage={setCurrentPage} user={user} />
            {!user && (
                <section className="py-32 bg-gray-50/50 dark:bg-[#0a0a0a] border-t-2 border-gray-200 dark:border-white/5 text-center transition-colors duration-500 relative overflow-hidden">
                     <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-100/30 via-transparent to-transparent dark:from-emerald-900/10 dark:via-transparent dark:to-transparent pointer-events-none"></div>
                     <FadeIn className="relative z-10">
                         <h2 className="text-[28px] md:text-[32px] font-heading font-semibold text-gray-900 dark:text-white mb-10 transition-colors duration-500 tracking-tight drop-shadow-sm">Ready to Unlock Your Brain's Full Potential?</h2>
                         <button onClick={() => setCurrentPage('register')} className="px-12 py-6 bg-gradient-to-r from-gray-900 to-black dark:from-white dark:to-gray-200 text-white dark:text-gray-900 font-ui font-medium text-xl rounded-[20px] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_40px_-10px_rgba(255,255,255,0.2)] hover:shadow-[0_30px_60px_-10px_rgba(59,130,246,0.4)] dark:hover:shadow-[0_30px_60px_-10px_rgba(52,211,153,0.4)] hover:-translate-y-2 transition-all border-2 border-transparent hover:border-blue-500/50">Begin Neural Activation</button>
                     </FadeIn>
                </section>
            )}
            <footer className="bg-white dark:bg-[#050505] border-t-2 border-gray-200 dark:border-white/10 pt-20 pb-10 transition-colors duration-500 relative overflow-hidden">
                {/* Background glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-emerald-500/10 dark:bg-emerald-900/20 blur-[120px] rounded-full pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        
                        {/* Column 1: Brand */}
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

                        {/* Column 2: Quick Links */}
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

                        {/* Column 3: Legal / Info */}
                        <div className="md:col-span-1">
                            <h4 className="text-xl font-heading font-bold text-gray-900 dark:text-white mb-6">Resources</h4>
                            <ul className="space-y-4">
                                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('privacy'); window.scrollTo(0,0); }} className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Privacy Policy</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('terms'); window.scrollTo(0,0); }} className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Terms of Service</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('ethics'); window.scrollTo(0,0); }} className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Data Ethics</a></li>
                                <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('security'); window.scrollTo(0,0); }} className="text-gray-600 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium transition-colors flex items-center group"><i className="las la-angle-right text-emerald-500 mr-2 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300"></i>Security Protocol</a></li>
                            </ul>
                        </div>

                        {/* Column 4: Social Connect */}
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

                    {/* Bottom Line */}
                    <div className="pt-8 border-t border-gray-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
                        <p className="text-gray-500 dark:text-gray-500 font-medium text-sm">
                            &copy; {new Date().getFullYear()} NeuroVerseAI. All cognitive systems operational.
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 font-bold text-base flex items-center">
                            Designed & Developed by <span className="ml-2 px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer">Debuggers Squad</span>
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

/* --- 7. Dashboard --- */
const Dashboard = ({ user, setCurrentPage, darkMode, setDarkMode }) => {
    const [dbData, setDbData] = useState(null);

    useEffect(() => {
        const fetchUserData = async () => {
            if (user && window.firebaseAPI && window.firebaseAPI.db) {
                try {
                    const api = window.firebaseAPI;
                    const snap = await api.getDoc(api.doc(api.db, "users", user.uid));
                    if (snap.exists()) setDbData(snap.data());
                } catch(e) {
                    console.error("Fetch Error:", e);
                }
            }
        };
        fetchUserData();
    }, [user]);

    // Format last login time
    const getLastLogin = () => {
        if (dbData?.lastLogin) {
            try {
                const d = dbData.lastLogin.toDate();
                return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
            } catch(e) { return 'Just Now'; }
        }
        return 'Just Now';
    };

    return (
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#050505] transition-colors duration-500">
            <Navbar setCurrentPage={setCurrentPage} currentPage="dashboard" darkMode={darkMode} setDarkMode={setDarkMode} user={user} isScrolled={true} />
        <div className="pt-32 max-w-7xl mx-auto px-6 pb-20">
                {/* Back to Home Arrow */}
                <div className="mb-6">
                    <motion.button
                        onClick={() => setCurrentPage('home')}
                        whileHover={{ x: -4 }}
                        whileTap={{ scale: 0.92 }}
                        className="flex items-center gap-3 group"
                        title="Back to Home"
                    >
                        <span className="w-11 h-11 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_6px_20px_rgba(99,102,241,0.4)] group-hover:shadow-[0_10px_30px_rgba(99,102,241,0.6)] transition-all duration-300">
                            <i className="las la-arrow-left text-white text-xl"></i>
                        </span>
                        <span className="text-sm font-bold text-gray-500 dark:text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Back to Home</span>
                    </motion.button>
                </div>

                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-[#111] border-2 border-gray-200 dark:border-white/10 p-12 rounded-[40px] shadow-2xl flex flex-col items-center text-center">
                    <img src={dbData?.photoURL || user?.photoURL || `https://ui-avatars.com/api/?name=${dbData?.name || user?.email}&background=10b981&color=fff&size=150`} className="w-32 h-32 rounded-full border-4 border-emerald-500 shadow-[0_10px_30px_rgba(59,130,246,0.4)] mb-8" alt="Profile" />
                    
                    <h1 className="text-[40px] md:text-[48px] font-heading font-semibold text-gray-900 dark:text-white mb-4">
                        Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">{dbData?.name || user?.displayName || 'Agent'}</span>
                    </h1>
                    <p className="text-xl text-gray-500 dark:text-gray-400 font-bold mb-12 bg-gray-100 dark:bg-white/5 py-3 px-8 rounded-full border border-gray-200 dark:border-white/10">
                        {dbData?.email || user?.email}
                    </p>
                    
                    {/* Sign Out + Last Login row */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
                        {/* Last Login badge */}
                        <div className="flex items-center gap-3 px-6 py-3.5 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 rounded-2xl">
                            <i className="las la-clock text-xl text-emerald-600 dark:text-emerald-400"></i>
                            <div className="text-left">
                                <p className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">Last Login</p>
                                <p className="text-sm font-bold text-emerald-700 dark:text-emerald-400">{getLastLogin()}</p>
                            </div>
                        </div>

                        {/* Sign Out button */}
                        <button
                            onClick={() => {
                                if (window.firebaseAPI) {
                                    window.firebaseAPI.signOut(window.firebaseAPI.auth);
                                    setCurrentPage('home');
                                }
                            }}
                            className="flex items-center gap-3 px-8 py-3.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 border-2 border-rose-400 dark:border-rose-500 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all duration-300 font-ui font-bold text-base rounded-2xl shadow-md hover:shadow-[0_10px_30px_rgba(244,63,94,0.3)] hover:-translate-y-0.5 group"
                        >
                            <i className="las la-sign-out-alt text-xl group-hover:translate-x-1 transition-transform"></i>
                            <span>Sign Out</span>
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

// Render App
const App = () => {
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState('home');
    const [darkMode, setDarkMode] = useState(false);
    const [isNavbarScrolled, setIsNavbarScrolled] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        if (window.firebaseAPI && window.firebaseAPI.auth) {
            const unsub = window.firebaseAPI.onAuthStateChanged(window.firebaseAPI.auth, (currentUser) => {
                setUser(currentUser);
            });
            return () => unsub();
        }
    }, []);

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    useEffect(() => {
        const timer = setTimeout(() => { setLoading(false); }, 3000);
        return () => clearTimeout(timer);
    }, []);

    // Global body class for the dotted grid background
    useEffect(() => {
        document.body.className = darkMode 
            ? "bg-[#050505] text-white bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px] transition-colors duration-500" 
            : "bg-[#FAFAFA] text-gray-900 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] transition-colors duration-500";
    }, [darkMode]);

    return (
        <>
        {/* Navbar is OUTSIDE the page transition wrapper so position:fixed always works */}
        {!loading && (
            <Navbar
                setCurrentPage={setCurrentPage}
                currentPage={currentPage}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                isScrolled={isNavbarScrolled}
                user={user}
            />
        )}

        <AnimatePresence mode="wait">
            {loading ? (
                <Preloader key="loader" />
            ) : (
                <motion.div
                    key={currentPage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="w-full min-h-screen"
                >
                    {currentPage === 'home' && (
                        <div className="relative w-full">
                            <main><MainWebsite setCurrentPage={setCurrentPage} setNavbarScrolled={setIsNavbarScrolled} user={user} /></main>
                        </div>
                    )}
                    {currentPage === 'about' && (
                        <div className="relative w-full"><window.AboutPage setCurrentPage={setCurrentPage} /></div>
                    )}
                    {currentPage === 'services' && (
                        <div className="relative w-full"><window.ServicesPage setCurrentPage={setCurrentPage} /></div>
                    )}
                    {currentPage === 'gallery' && (
                        <div className="relative w-full"><window.GalleryPage setCurrentPage={setCurrentPage} /></div>
                    )}
                    {currentPage === 'contact' && (
                        <div className="relative w-full"><window.ContactPage setCurrentPage={setCurrentPage} /></div>
                    )}
                    {currentPage === 'privacy' && (
                        <div className="relative w-full"><window.PrivacyPage setCurrentPage={setCurrentPage} /></div>
                    )}
                    {currentPage === 'terms' && (
                        <div className="relative w-full"><window.TermsPage setCurrentPage={setCurrentPage} /></div>
                    )}
                    {currentPage === 'ethics' && (
                        <div className="relative w-full"><window.EthicsPage setCurrentPage={setCurrentPage} /></div>
                    )}
                    {currentPage === 'security' && (
                        <div className="relative w-full"><window.SecurityPage setCurrentPage={setCurrentPage} /></div>
                    )}
                    {currentPage === 'login' && <Login setCurrentPage={setCurrentPage} />}
                    {currentPage === 'register' && <Register setCurrentPage={setCurrentPage} />}
                    {currentPage === 'dashboard' && <Dashboard user={user} setCurrentPage={setCurrentPage} darkMode={darkMode} setDarkMode={setDarkMode} />}
                </motion.div>
            )}
        </AnimatePresence>
        </>
    );
};

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);
root.render(<App />);
