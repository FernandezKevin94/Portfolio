import { motion } from "framer-motion";

export default function Projects() {
    return (
        <section
            id="projects"
            className="min-h-screen snap-start flex flex-col items-center justify-center text-center px-6 bg-[#000000]"
        >
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="max-w-3xl text-center"
            >
                <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6">
                    Mes projets
                </h2>

                <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                    phrase d'accroche
                    <br /><br />
                    ici aussi
                </p>

            </motion.div>

        </section>
    )
}
