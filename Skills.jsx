import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGithub, FaJava, FaPython, FaNodeJs } from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiExpress } from 'react-icons/si';
import { motion } from 'framer-motion';

const Skills = () => {
    const techs = [
        {
            id: 1,
            name: 'Java',
            icon: <FaJava className="text-orange-600" size={50} />,
            style: 'shadow-orange-600',
        },
        {
            id: 2,
            name: 'Python',
            icon: <FaPython className="text-yellow-400" size={50} />,
            style: 'shadow-yellow-400',
        },
        {
            id: 3,
            name: 'React',
            icon: <FaReact className="text-blue-400" size={50} />,
            style: 'shadow-blue-400',
        },
        {
            id: 4,
            name: 'Node.js',
            icon: <FaNodeJs className="text-green-500" size={50} />,
            style: 'shadow-green-500',
        },
        {
            id: 5,
            name: 'MongoDB',
            icon: <SiMongodb className="text-green-400" size={50} />,
            style: 'shadow-green-400',
        },
        {
            id: 6,
            name: 'Express',
            icon: <SiExpress className="text-white" size={50} />,
            style: 'shadow-white',
        },
        {
            id: 7,
            name: 'Tailwind',
            icon: <SiTailwindcss className="text-sky-400" size={50} />,
            style: 'shadow-sky-400',
        },
        {
            id: 8,
            name: 'GitHub',
            icon: <FaGithub className="text-gray-400" size={50} />,
            style: 'shadow-gray-400',
        },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 50 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div name="skills" className="w-full min-h-screen bg-secondary text-textPrimary py-20 relative">
            <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-neon to-transparent"></div>

            <div className="max-w-screen-lg mx-auto p-4 flex flex-col justify-center w-full h-full relative z-10">
                <div className="mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl font-bold font-display inline border-b-2 border-neon text-white"
                    >
                        Skills
                    </motion.h2>
                    <p className="py-6 text-textSecondary font-light">Technologies I work with</p>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 text-center py-8 px-12 sm:px-0"
                >
                    {techs.map(({ id, name, icon }) => (
                        <motion.div
                            key={id}
                            variants={item}
                            whileHover={{ scale: 1.05, y: -5, transition: { duration: 0.2 } }}
                            className="glass-card py-6 rounded-lg hover:shadow-[0_0_20px_rgba(0,255,136,0.15)] hover:border-neon/50 duration-300 group flex flex-col items-center justify-center cursor-default bg-dark/40 border-transparent relative"
                        >
                            <div className="absolute inset-0 bg-neon/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                            <div className="w-20 mx-auto mb-4 group-hover:drop-shadow-[0_0_15px_rgba(0,255,136,0.8)] transition-all duration-300 relative z-10">{icon}</div>
                            <p className="mt-4 font-normal text-lg tracking-wide group-hover:text-neon transition-colors relative z-10">{name}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Skills;
