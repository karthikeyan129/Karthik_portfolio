import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaArrowRight, FaDownload } from 'react-icons/fa';

const Hero = () => {
    return (
        <div
            name="home"
            className="h-screen w-full bg-dark flex flex-col justify-center items-center relative overflow-hidden cyber-grid"
        >
            {/* Animated Gradient Orbs */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-neon/20 rounded-full blur-[100px] pointer-events-none"
            ></motion.div>
            <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none"
            ></motion.div>

            <div className="max-w-screen-lg mx-auto flex flex-col items-center justify-center h-full px-4 md:flex-row relative z-10">
                <div className="flex flex-col justify-center h-full text-center md:text-left">

                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0, x: -50 },
                            visible: { opacity: 1, x: 0, transition: { staggerChildren: 0.1, duration: 0.8 } }
                        }}
                    >
                        <motion.span variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="text-neon font-mono text-lg mb-4 block tracking-widest">
                            &lt;HELLO_WORLD /&gt;
                        </motion.span>
                        <motion.h2 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="text-5xl sm:text-7xl font-bold font-display text-textPrimary mb-4 leading-tight">
                            I'm <span className="text-neon relative border-b-4 border-transparent hover:border-neon transition-all cursor-default">T. Karthikeyan</span>
                        </motion.h2>
                        <motion.h3 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="text-2xl sm:text-3xl font-medium text-textSecondary mb-6 font-display">
                            Full Stack Developer <span className="text-neon">|</span> AI & Cybersecurity
                        </motion.h3>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-textSecondary py-4 max-w-lg mx-auto md:mx-0 text-lg font-light leading-relaxed border-l-2 border-neon/50 pl-4 bg-gradient-to-r from-neon/5 to-transparent rounded-r-md"
                    >
                        "Turning ideas into secure, modern web experiences."
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5, duration: 0.8 }}
                        className="flex flex-wrap gap-6 justify-center md:justify-start mt-8"
                    >
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            className="btn-primary"
                        >
                            View Projects
                            <span className="ml-2 group-hover:translate-x-1 duration-300">
                                <FaArrowRight />
                            </span>
                        </Link>
                        <a
                            href="/T.Karthikeyan_Resume.pdf"
                            download="T.Karthikeyan_Resume.pdf"
                            className="btn-outline inline-flex items-center"
                        >
                            Download CV
                            <FaDownload className="ml-2" size={14} />
                        </a>
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            className="btn-outline"
                        >
                            Contact Me
                        </Link>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 2, duration: 2, repeat: Infinity }}
                className="absolute bottom-10 w-full flex justify-center"
            >
                <div className="w-[30px] h-[50px] rounded-3xl border-2 border-textSecondary flex justify-center p-2">
                    <motion.div
                        animate={{ y: [0, 15, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-1.5 h-1.5 bg-neon rounded-full mb-1"
                    />
                </div>
            </motion.div>
        </div>
    );
};

export default Hero;
