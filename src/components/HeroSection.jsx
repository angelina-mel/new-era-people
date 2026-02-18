import { motion } from 'framer-motion';

const HeroSection = () => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">

            {/* Background Ambience (Subtle Glow) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ scale: 1, opacity: 0 }}
                animate={{ scale: 1.1, opacity: 1 }}
                transition={{ duration: 10, ease: "easeOut" }}
                className="relative z-10"
            >
                <h1 className="text-6xl md:text-9xl font-serif font-bold tracking-tight mb-4 text-gradient-gold drop-shadow-lg">
                    ՆՈՐ ԴԱՐԵՐ
                </h1>

                <p className="text-xl md:text-2xl text-white font-sans font-light tracking-widest uppercase opacity-90">
                    18-19-րդ դարերի հեղափոխությունը
                </p>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 flex flex-col items-center gap-2 opacity-50"
            >
                <span className="text-xs uppercase tracking-widest text-amber-500">Բացահայտել</span>
                <div className="w-px h-16 bg-gradient-to-b from-amber-500 to-transparent" />
            </motion.div>

        </section>
    );
};

export default HeroSection;
