import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div name="about" className="w-full min-h-screen bg-dark text-textPrimary py-20 relative">
            <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full relative z-10">
                <div className="pb-8">
                    <motion.h2
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl font-bold font-display inline border-b-2 border-neon text-white"
                    >
                        About
                    </motion.h2>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
                    className="glass-card p-6 sm:p-10 mt-6 border border-white/5 relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-neon to-transparent pointer-events-none"></div>
                    <p className="text-base sm:text-xl mt-2 sm:mt-4 text-gray-300 leading-relaxed font-light">
                        I am a passionate <strong>Full Stack Developer</strong> and an <strong>Artificial Intelligence & Data Science</strong> student at <strong>Annai Mira College of Engineering</strong>. My journey involves bridging the gap between intelligent algorithms and seamless web experiences.
                    </p>
                    <br />
                    <p className="text-base sm:text-xl text-gray-300 leading-relaxed font-light">
                        With a strong foundation in <strong>Java, MERN Stack, and Python</strong>, I aim to build secure and scalable applications. I am also deeply interested in <strong>Cybersecurity</strong>, constantly exploring ways to make the web a safer place while delivering high-performance UI/UX.
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default About;
