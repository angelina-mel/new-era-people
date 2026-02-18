import { useState } from 'react';
import { motion } from 'framer-motion';

const roles = [
    { id: 'inventor', label: 'Գյուտարար', message: 'Դուք կփոխեք աշխարհը ձեր մեքենաներով։' },
    { id: 'artist', label: 'Արվեստագետ', message: 'Դուք գույն կհաղորդեք մոխրագույն քաղաքին։' },
    { id: 'banker', label: 'Բանկիր', message: 'Դուք կֆինանսավորեք ապագան։' }
];

const TheInventorDesk = () => {
    const [selectedRole, setSelectedRole] = useState(null);

    return (
        <section className="min-h-screen w-full relative flex items-center justify-center py-20 bg-[#2a1b15] overflow-hidden">

            {/* Wood Texture Background */}
            <div
                className="absolute inset-0 opacity-40 mix-blend-overlay"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")` }}
            />

            <div className="relative z-10 p-6 md:p-12 bg-[#f5e6d3] text-[#3E2723] rounded-sm shadow-2xl max-w-3xl w-full mx-4 rotate-1 origin-top-left border-8 border-double border-[#5D4037]">

                {/* Parchment Texture */}
                <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')]" />

                <div className="text-center relative z-20">
                    <h2 className="text-3xl md:text-5xl font-steampunk mb-2 text-[#3E2723]">
                        Ստեղծիր Քո Պատմությունը
                    </h2>
                    <p className="font-content italic opacity-70 mb-8 border-b border-[#3E2723] pb-4 inline-block">
                        1850 A.D.
                    </p>

                    <div className="mb-8">
                        <label className="block text-xl font-content font-bold mb-4">
                            Եթե դուք ապրեիք 1850-ին, ո՞վ կլինեիք։
                        </label>
                        <textarea
                            className="w-full bg-transparent border-2 border-[#8B4513] rounded p-4 font-content text-lg min-h-[120px] focus:outline-none focus:border-[#b5a642] resize-none"
                            placeholder="Գրեք ձեր մտքերը այստեղ..."
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        {roles.map((role) => (
                            <button
                                key={role.id}
                                onClick={() => setSelectedRole(role)}
                                className={`
                  py-4 px-6 font-steampunk text-lg border-2 rounded transition-all
                  ${selectedRole?.id === role.id
                                        ? 'bg-[#3E2723] text-[#f5e6d3] border-[#3E2723]'
                                        : 'bg-transparent text-[#3E2723] border-[#3E2723] hover:bg-[#3E2723]/10'}
                `}
                            >
                                {role.label}
                            </button>
                        ))}
                    </div>

                    {selectedRole && (
                        <motion.div
                            initial={{ scale: 2, opacity: 0, rotate: -20 }}
                            animate={{ scale: 1, opacity: 1, rotate: -15 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                            className="mt-8 border-4 border-red-800 text-red-800 font-steampunk text-2xl md:text-4xl px-8 py-4 inline-block uppercase tracking-widest opacity-80 mix-blend-multiply mask-stamp"
                            style={{ padding: '0.5rem 2rem', transform: 'rotate(-10deg)' }}
                        >
                            ՀԱՍՏԱՏՎԱԾ Է
                        </motion.div>
                    )}

                    {selectedRole && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="mt-6 text-xl font-content font-bold text-[#8B0000]"
                        >
                            «{selectedRole.message}»
                        </motion.p>
                    )}

                </div>
            </div>

        </section>
    );
};

export default TheInventorDesk;
