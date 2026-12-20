import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [nav, setNav] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { id: 1, link: 'home' },
        { id: 2, link: 'about' },
        { id: 3, link: 'skills' },
        { id: 4, link: 'projects' },
        { id: 5, link: 'experience' },
        { id: 6, link: 'contact' },
    ];

    return (
        <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`fixed w-full h-20 z-50 transition-all duration-300 ${scrolled ? 'bg-dark/80 backdrop-blur-md border-b border-neon/20 shadow-[0_4px_30px_rgba(0,255,136,0.1)]' : 'bg-transparent'}`}
        >
            <div className="flex justify-between items-center w-full h-full px-4 md:px-20">
                <div>
                    <h1 className="text-3xl font-bold font-display ml-2 cursor-pointer text-white tracking-widest uppercase">
                        Karthi<span className="text-neon">keyan</span>
                    </h1>
                </div>

                <ul className="hidden md:flex gap-8">
                    {links.map(({ id, link }) => (
                        <li
                            key={id}
                            className="px-4 cursor-pointer capitalize font-medium text-textSecondary relative group overflow-hidden"
                        >
                            <Link
                                to={link}
                                smooth={true}
                                duration={500}
                                className="group-hover:text-neon transition-colors duration-300 block py-2"
                            >
                                {link}
                            </Link>
                            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-neon transform -translate-x-100 group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                        </li>
                    ))}
                </ul>

                <div
                    onClick={() => setNav(!nav)}
                    className="cursor-pointer pr-4 z-10 text-white md:hidden hover:text-neon transition-colors"
                >
                    {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
                </div>

                {nav && (
                    <motion.ul
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen bg-dark/95 backdrop-blur-xl text-textPrimary"
                    >
                        {links.map(({ id, link }) => (
                            <li
                                key={id}
                                className="px-4 cursor-pointer capitalize py-6 text-4xl hover:text-neon duration-200"
                            >
                                <Link
                                    onClick={() => setNav(!nav)}
                                    to={link}
                                    smooth={true}
                                    duration={500}
                                >
                                    {link}
                                </Link>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </div>
        </motion.div>
    );
};

export default Navbar;
