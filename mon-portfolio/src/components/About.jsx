import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen snap-start flex items-center justify-center px-6"
    >
      <div className="max-w-6xl w-full">
        
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex-1 text-left"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6">
              À propos de moi
            </h2>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-4">
              Phrase d'accroche sur ton parcours, ta passion pour le dev,
              ce qui te motive dans la création web.
            </p>

            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
              Une deuxième partie pour parler de tes compétences,
              ton approche du développement, tes objectifs professionnels.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <img 
              src="/images/glowing-developer-workspace-stockcake.webp" 
              alt="workspace"
              className="w-full max-w-md mx-auto rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}