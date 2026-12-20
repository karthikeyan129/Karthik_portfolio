import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
    const experiences = [
        {
            id: 1,
            role: "B.Tech - Artificial Intelligence & Data Science",
            company: "Annai Mira College of Engineering",
            period: "2021 - 2025",
            desc: "Pursuing a degree in AI & DS, focusing on machine learning algorithms, data structures, and advanced python programming."
        },
        {
            id: 2,
            role: "Full Stack Development",
            company: "Self-Paced Learning",
            period: "2023 - Present",
            desc: "Mastering the MERN stack (MongoDB, Express, React, Node.js) to build scalable and modern web applications."
        },
        {
            id: 3,
            role: "Cybersecurity Enthusiast",
            company: "Independent Study",
            period: "2024 - Present",
            desc: "Exploring network security, ethical hacking, and secure coding practices to enhance application security."
        },
    ];

    return (
        <div name="experience" className="w-full min-h-screen bg-secondary text-textPrimary py-20">
            <div className="max-w-screen-lg p-4 mx-auto w-full h-full">
                <div className="pb-8">
                    <h2 className="text-4xl font-bold font-display inline border-b-2 border-neon text-white">
                        Education & Experience
                    </h2>
                    <p className="py-6 text-textSecondary font-light">My academic and professional journey</p>
                </div>

                <div className="mt-10 relative border-l-2 border-neon/20 ml-4 md:ml-6 space-y-12">
                    {/* Static line glow effect */}
                    <div className="absolute top-0 left-[-2px] h-full w-[2px] bg-gradient-to-b from-neon/50 to-transparent"></div>

                    {experiences.map(({ id, role, company, period, desc }, index) => (
                        <motion.div
                            key={id}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="relative pl-8 md:pl-12 group"
                        >
                            <span className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-dark border-2 border-neon group-hover:bg-neon group-hover:shadow-[0_0_10px_rgba(0,255,136,0.8)] transition-all duration-300"></span>

                            <div className="p-6 rounded-lg bg-dark/30 hover:bg-secondary/50 border border-transparent hover:border-neon/20 transition-all duration-300 backdrop-blur-sm">
                                <h3 className="text-2xl font-bold text-white font-display flex items-center gap-3">
                                    {role}
                                </h3>
                                <span className="block mb-3 text-sm font-semibold tracking-wide text-neon mt-1 uppercase">{company} | {period}</span>
                                <p className="mb-4 text-base font-light text-textSecondary leading-relaxed group-hover:text-white transition-colors">{desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Experience;
