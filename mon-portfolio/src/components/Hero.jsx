import { motion } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Hero() {
    const slideUp = {
        hidden: { opacity: 0, y: 30 },
        visible: (custom) => ({
            opacity: 1,
            y: 0,
            transition: { delay: custom * 0.3, duration: 0.6, ease: "easeOut" },
        }),
    };

    return (
        <section
            id="hero"
            className="min-h-screen snap-start flex flex-col items-center justify-center text-center px-6"
        >
            <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-4 md:mb-6 mt-5 leading-tight"
                initial="hidden"
                animate="visible"
                custom={0}
                variants={slideUp}
            >
                Quand le code<br />
                <span className="block pb-2 bg-gradient-to-r from-blue-800 via-teal-500 to-purple-700
                     bg-clip-text text-transparent">
                    devient expérience
                </span>
            </motion.h1>

            <motion.p
                className="text-gray-300 text-base sm:text-lg md:text-xl max-w-md sm:max-w-2xl mb-6 md:mb-8 leading-relaxed"
                initial="hidden"
                animate="visible"
                custom={1}
                variants={slideUp}
            >
                Je m'appelle Kevin Fernandez,<br />
                développeur web en devenir.<br /><br />
                Le numérique est mon terrain d’expression :<br />
                je crée des sites alliant esthétique et performance.<br /><br />
                Je recherche des opportunités pour contribuer à des projets innovants.
            </motion.p>

            <motion.div
                className="flex flex-col sm:flex-row gap-4 w-full max-w-xs sm:max-w-none justify-center"
                initial="hidden"
                animate="visible"
                custom={2}
                variants={slideUp}
            >
                <a
                    href="#projects"
                    className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-800 via-teal-500 to-purple-700
                    rounded-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 transform hover:-translate-y-1 text-center"
                >
                    Découvrez Mes Projets
                </a>

                <a
                    href="#contact"
                    className="w-full sm:w-auto px-6 py-3 border hover:shadow-2xl hover:shadow-purple-500/50 border-purple-500 rounded-full hover:bg-purple-500/10 transition-all duration-300 transform hover:-translate-y-1 text-center"
                >
                    Me contacter
                </a>
            </motion.div>

            <motion.div
                className="flex gap-4 mt-4 justify-center"
                initial="hidden"
                animate="visible"
                custom={3}
                variants={slideUp}
            >
                <a
                    href="https://www.linkedin.com/in/kevin-fernandez-développeur-web"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-all duration-300 tranform hover:-translate-x-1 w-12 h-12 flex items-center justify-center border border-gray-500 rounded-full hover:border-purple-500 hover:text-purple-500 transition shadow-md hover:shadow-purple-500/50"
                >
                    <FaLinkedin className="text-xl" />
                </a>
                <a
                    href="https://github.com/FernandezKevin94"
                    target="_blank"
                    rel="noopener noreferrer"
                    className=" transition-all duration-300 transform hover:translate-x-1 w-12 h-12 flex items-center justify-center border border-gray-500 rounded-full hover:border-purple-500 hover:text-purple-500 transition shadow-md hover:shadow-purple-500/50"
                >
                    <FaGithub className="text-xl" />
                </a>
            </motion.div>
        </section>
    );
}
