import { motion, useScroll, useTransform } from 'framer-motion';

const PocketWatch = () => {
    const { scrollYProgress } = useScroll();
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 360 * 5]); // Spin 5 times total

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center">
            {/* Watch Body */}
            <div className="relative w-24 h-24 md:w-32 md:h-32 bg-[#1a0f00] rounded-full border-4 border-[#b5a642] shadow-[0_0_20px_#b5a64280]">

                {/* Watch Face Detail */}
                <div className="absolute inset-2 border border-[#FFD700] rounded-full opacity-50" />
                <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[#b5a642] font-serif text-xs">XII</div>
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[#b5a642] font-serif text-xs">VI</div>
                <div className="absolute left-1 top-1/2 -translate-y-1/2 text-[#b5a642] font-serif text-xs">IX</div>
                <div className="absolute right-1 top-1/2 -translate-y-1/2 text-[#b5a642] font-serif text-xs">III</div>

                {/* Center Pin */}
                <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-[#FFD700] rounded-full transform -translate-x-1/2 -translate-y-1/2 z-20 shadow-md" />

                {/* Hour Hand (Slow) */}
                <motion.div
                    style={{ rotate: useTransform(scrollYProgress, [0, 1], [0, 360]) }}
                    className="absolute top-1/2 left-1/2 w-1 h-8 bg-[#b5a642] origin-bottom -translate-x-1/2 -translate-y-full z-10 rounded-full"
                />

                {/* Minute Hand (Fast / Scroll Driven) */}
                <motion.div
                    style={{ rotate }}
                    className="absolute top-1/2 left-1/2 w-0.5 h-12 bg-[#FFD700] origin-bottom -translate-x-1/2 -translate-y-full z-10 rounded-full shadow-[0_0_5px_gold]"
                />
            </div>

            {/* Chain (Decorative) */}
            <div className="w-1 h-20 bg-gradient-to-b from-[#b5a642] to-transparent opacity-50 -mt-2" />

            <div className="mt-2 text-[#b5a642] font-steampunk text-xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                1850
            </div>
        </div>
    );
};

export default PocketWatch;
