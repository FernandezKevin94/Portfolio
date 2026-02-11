import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="fixed w-full z-20 top-0 left-0 bg-[#0A0A14]/90 backdrop-blur-md shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    <div className=" text-2xl font-bold text-white">
                        <a href="#hero"> MonPortfolio</a>
                    </div>

                    <div className="hidden md:flex space-x-8">

                         <a href="#about" className="text-white hover:text-purple-400 transition">
                            À propos de moi
                        </a>
                        
                        <a href="#projects" className="text-white hover:text-purple-400 transition">
                            Projets
                        </a>
                        <a href="#skills" className="text-white hover:text-purple-400 transition">
                            Compétences
                        </a>
                        <a href="#contact" className="text-white hover:text-purple-400 transition">
                            Contact
                        </a>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className="text-white focus:outline-none"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                {isOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-[#0A0A14]/95 backdrop-blur-md shadow-lg">
                    <a
                        href="#projects"
                        className="block px-4 py-3 text-white hover:bg-purple-700/20 transition"
                        onClick={() => setIsOpen(false)}
                    >
                        Projets
                    </a>
                    <a
                        href="#skills"
                        className="block px-4 py-3 text-white hover:bg-purple-700/20 transition"
                        onClick={() => setIsOpen(false)}
                    >
                        Compétences
                    </a>
                    <a
                        href="#contact"
                        className="block px-4 py-3 text-white hover:bg-purple-700/20 transition"
                        onClick={() => setIsOpen(false)}
                    >
                        Contact
                    </a>
                </div>
            )}
        </nav>
    );
}
