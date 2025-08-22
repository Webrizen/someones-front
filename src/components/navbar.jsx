// Navbar.jsx
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import AnimatedLogo from "./AnimatedLogo";

// Navigation links
const navItems = [
    { title: "Home", href: "#home", type: "scroll" },
    { title: "Courses", href: "/courses", type: "page" },
    { title: "About", href: "/about", type: "page" },
    { title: "Resources", href: "/resources", type: "page" },
    { title: "Community", href: "/community", type: "page" },
    { title: "Contact", href: "#contact", type: "scroll" },
];

// Animation variants
const menuSlide = {
    initial: { x: "calc(100% + 100px)" },
    enter: {
        x: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
    exit: {
        x: "calc(100% + 100px)",
        transition: { duration: 0.5, ease: [0.55, 0.06, 0.68, 0.19] },
    },
};
const slide = {
    initial: { x: 80, opacity: 0 },
    enter: (i) => ({
        x: 0,
        opacity: 1,
        transition: {
            duration: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: 0.03 * i,
        },
    }),
    exit: (i) => ({
        x: 80,
        opacity: 0,
        transition: {
            duration: 0.4,
            ease: [0.55, 0.06, 0.68, 0.19],
            delay: 0.02 * i,
        },
    }),
};
const scale = {
    open: { scale: 1, transition: { duration: 0.25 } },
    closed: { scale: 0, transition: { duration: 0.2 } },
};

// Curved background shape
function Curve() {
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const resize = () =>
            setDimensions({ width: window.innerWidth, height: window.innerHeight });
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    const initialPath = `M100 0 L100 ${dimensions.height} Q-100 ${dimensions.height / 2} 100 0`;
    const targetPath = `M100 0 L100 ${dimensions.height} Q100 ${dimensions.height / 2} 100 0`;

    const curve = {
        initial: { d: initialPath },
        enter: { d: targetPath, transition: { duration: 0.8 } },
        exit: { d: initialPath, transition: { duration: 0.6 } },
    };

    return (
        <svg className="absolute top-0 -left-24 w-24 h-full fill-[var(--color-soft-blue)] stroke-none">
            <motion.path variants={curve} initial="initial" animate="enter" exit="exit" />
        </svg>
    );
}

// Single nav link
function NavLink({ data, isActive, setSelectedIndicator, onCloseMenu }) {
    const { title, href, index, type } = data;
    
    const handleClick = (e) => {
        if (type === "scroll") {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            // Close menu after scroll
            if (onCloseMenu) {
                setTimeout(() => onCloseMenu(), 500);
            }
        } else if (type === "external") {
            // For external links, open in new tab
            window.open(href, '_blank', 'noopener,noreferrer');
            // Close menu after opening external link
            if (onCloseMenu) {
                onCloseMenu();
            }
        } else if (type === "page") {
            // For page navigation, navigate to the page
            window.location.href = href;
            // Close menu after navigation
            if (onCloseMenu) {
                onCloseMenu();
            }
        }
    };

    return (
        <motion.div
            className="relative flex items-center"
            onMouseEnter={() => setSelectedIndicator(href)}
            custom={index}
            variants={slide}
            initial="initial"
            animate="enter"
            exit="exit"
        >
            <motion.div
                variants={scale}
                animate={isActive ? "open" : "closed"}
                className="w-2.5 h-2.5 bg-white rounded-full absolute -left-7"
            />
            <a
                href={href}
                onClick={handleClick}
                className="text-white hover:text-[var(--color-dusty-rose)] transition-all duration-300 ease-out hover:translate-x-1 cursor-pointer"
            >
                {title}
            </a>
        </motion.div>
    );
}

// Full slide menu
function NavMenu({ activePath, onCloseMenu }) {
    const [selectedIndicator, setSelectedIndicator] = useState(activePath);

    return (
        <motion.div
            variants={menuSlide}
            initial="initial"
            animate="enter"
            exit="exit"
            className="h-screen bg-[var(--color-muted-green)] fixed right-0 top-0 text-white z-[9999]"
        >
            <div className="box-border h-full p-24 flex flex-col justify-between">
                <div
                    onMouseLeave={() => setSelectedIndicator(activePath)}
                    className="flex flex-col text-5xl gap-3 mt-20"
                >
                    <div className="text-white/70 border-b border-white/40 uppercase text-xs mb-10 pb-2">
                        Navigation
                    </div>
                    {navItems.map((data, index) => (
                        <NavLink
                            key={index}
                            data={{ ...data, index }}
                            isActive={selectedIndicator === data.href}
                            setSelectedIndicator={setSelectedIndicator}
                            onCloseMenu={onCloseMenu}
                        />
                    ))}
                </div>

                <div className="flex flex-wrap">
                    <div className="w-1/2">
                        <div className="text-white/70 border-b border-white/40 uppercase text-xs mb-2 pb-1">
                            Socials
                        </div>
                        <div className="text-white text-sm space-y-1">
                            {["Awwwards", "Instagram", "Dribbble", "LinkedIn"].map((s) => (
                                <div
                                    key={s}
                                    className="hover:text-[var(--color-dusty-rose)] transition-colors duration-200 cursor-pointer"
                                >
                                    {s}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <Curve />
        </motion.div>
    );
}

// Exported Navbar
export default function Navbar({ onFishSwim, fishSwimming, hasSwumOnce, isHidden = false }) {
   const [isActive, setIsActive] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();

    // Track scroll position
    useMotionValueEvent(scrollY, "change", (latest) => {
        const halfViewport = window.innerHeight / 1.5;
        setScrolled(latest > halfViewport);
    });


    return (
        <>
            {/* Top nav bar */}
            <motion.header 
                className={`fixed inset-x-0 z-[99999] h-20 flex items-center top-0 transition-all duration-300 ease-in-out`}
                animate={{
                    y: isHidden ? -80 : 0,
                    opacity: isHidden ? 0 : 1
                }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
            >
                <div className="absolute inset-0 bg-[var(--color-muted-green)] rounded-b-3xl"></div>
                <div className="mx-auto container w-full h-full relative z-10">
                    <nav className="flex justify-between items-center h-full px-5 sm:px-10 md:px-12 lg:px-5">
                        <div className="md:flex hidden items-center space-x-3">
                            <a
                                href="#"
                                className={`relative ${scrolled ? "text-gray-700 hover:text-gray-900" : "text-gray-300 hover:text-gray-400"} transition-colors duration-300 group`}
                            >
                                <span className="relative z-10">Educational Resources</span>
                                <span className={`absolute bottom-0 left-0 w-0 h-px ${scrolled ? "bg-gray-900" : "bg-gray-100"} transition-all duration-300 group-hover:w-full`}></span>
                            </a>

                            <span className={`${scrolled ? "text-gray-600" : "text-gray-400"} select-none`}>•</span>

                            <a
                                href="#"
                                className={`relative ${scrolled ? "text-gray-700 hover:text-gray-900" : "text-gray-300 hover:text-gray-400"} transition-colors duration-300 group`}
                            >
                                <span className="relative z-10">Community</span>
                                <span className={`absolute bottom-0 left-0 w-0 h-px ${scrolled ? "bg-gray-900" : "bg-gray-100"} transition-all duration-300 group-hover:w-full`}></span>
                            </a>
                        </div>

                        {/* Left logo - Reduced spacing */}
                        <div className="flex items-center gap-x-0 font-semibold text-sm sm:text-base lg:text-lg">
                          <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center p-0 pr-0">
                            <img 
                              src="/tunalismus .png" 
                              alt="Tunalismus Logo" 
                              className="h-12 w-auto object-contain"
                            />
                          </div>
                          <div className="flex items-center">
                            <div className="w-px h-4 sm:h-6 bg-white mx-1 sm:mx-1.5"></div>
                            <span className="text-white font-bold text-sm sm:text-base lg:text-lg">
                              Tunalismus
                            </span>
                          </div>
                        </div>

                        {/* Login Links and Menu - Desktop */}
                        <div className="hidden md:flex items-center space-x-2 mr-4">
                          <a 
                            href="https://tunalismus-prod.vercel.app/login/trainer" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`text-xs font-medium px-3 py-1.5 rounded-full transition-all duration-300 ${
                              scrolled 
                                ? "text-gray-700 hover:text-gray-900 bg-gray-100 hover:bg-gray-200" 
                                : "text-white hover:text-[var(--color-dusty-rose)] bg-white/10 hover:bg-white/20"
                            }`}
                          >
                            👨‍🏫 Trainer
                          </a>
                          <a 
                            href="https://tunalismus-prod.vercel.app/login/student" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className={`text-xs font-medium px-3 py-1.5 rounded-full transition-all duration-300 ${
                              scrolled 
                                ? "text-gray-700 hover:text-gray-900 bg-gray-100 hover:bg-gray-200" 
                                : "text-white hover:text-[var(--color-dusty-rose)] bg-white/10 hover:bg-white/20"
                            }`}
                          >
                            🎓 Student
                          </a>
                          <button
                              onClick={() => setIsActive(!isActive)}
                              className={`${scrolled ? "bg-[var(--color-muted-green)] text-white" : "bg-white text-black"} rounded-full px-3 py-1.5 flex items-center justify-center transition-all duration-300 cursor-pointer`}
                          >
                              <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  strokeWidth="1.5"
                                  stroke="currentColor"
                                  className="w-4 h-4 mr-1"
                              >
                                  <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="M3.75 9h16.5m-16.5 6.75h16.5"
                                  />
                              </svg>
                              <span className="text-xs">Menu</span>
                          </button>
                        </div>

                        {/* Right controls - Mobile Responsive */}
                        <motion.div 
                            className="md:hidden grid grid-cols-[1fr_.3fr] items-center p-1 rounded-full"
                            animate={{
                                backgroundColor: scrolled ? "rgba(31, 41, 55, 0.1)" : "var(--color-muted-green)"
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            <button
                                onClick={() => setIsActive(!isActive)}
                                className={`w-full ${scrolled ? "bg-[var(--color-muted-green)] text-white" : "bg-white text-black"} rounded-full px-2 sm:px-4 py-2 flex items-center justify-center transition-all duration-300 cursor-pointer`}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="1.5"
                                    stroke="currentColor"
                                    className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3.75 9h16.5m-16.5 6.75h16.5"
                                    />
                                </svg>
                                <span className="text-xs sm:text-sm">Menu</span>
                            </button>
                            <div className={`size-8 rounded-full ${scrolled ? "bg-gray-100 text-gray-900" : "bg-[var(--color-muted-green)] text-[var(--color-warm-gray)]"} flex justify-center items-center cursor-pointer hover:bg-accent-hover transition-colors duration-300 p-2 mr-1`}>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                                </svg>
                            </div>
                        </motion.div>
                    </nav>
                </div>
            </motion.header>

            {/* Animated menu */}
            <AnimatePresence mode="wait">
                {isActive && <NavMenu activePath="/" onCloseMenu={() => setIsActive(false)} />}
            </AnimatePresence>
        </>
    );
}
