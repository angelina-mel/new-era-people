import { motion, useScroll, useSpring } from 'framer-motion';
import { Book } from 'lucide-react';

const Navigation = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            {/* Top Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-amber-500 origin-left z-50 shadow-[0_0_10px_#f59e0b]"
                style={{ scaleX }}
            />

            {/* Scroll to Top FAB */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={scrollToTop}
                className="fixed bottom-8 right-8 w-16 h-16 bg-amber-600 text-white rounded-full flex items-center justify-center shadow-2xl border-2 border-amber-400 z-50 hover:bg-amber-500 transition-colors"
            >
                <Book size={28} />
            </motion.button>
        </>
    );
};

export default Navigation;
