import React, { Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaArrowRight, FaDownload } from 'react-icons/fa';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import photo from '../assets/profile-photo-optimized.jpeg';
import ErrorBoundary from './ErrorBoundary';

const portraitFallback = (
    <img
        src={photo}
        alt="T. Karthikeyan"
        className="w-full h-full object-cover object-top rounded-[2rem] border border-neon/30 shadow-[0_0_40px_rgba(0,255,136,0.12)]"
    />
);

const PortraitScene = ({ reducedMotion, enablePointerTilt }) => {
    const groupRef = useRef();
    const pointerTarget = useRef({ x: 0, y: 0 });
    const scrollTarget = useRef(0);
    const texture = useTexture(photo);

    useEffect(() => {
        const handlePointerMove = (event) => {
            if (!enablePointerTilt) return;
            pointerTarget.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
            pointerTarget.current.y = -(event.clientY / window.innerHeight - 0.5) * 2;
        };
        const handlePointerLeave = () => {
            pointerTarget.current.x = 0;
            pointerTarget.current.y = 0;
        };
        const handleScroll = () => {
            const heroHeight = window.innerHeight || 1;
            scrollTarget.current = Math.min(1, Math.max(0, window.scrollY / heroHeight));
        };

        if (enablePointerTilt) {
            window.addEventListener('pointermove', handlePointerMove, { passive: true });
            document.addEventListener('pointerleave', handlePointerLeave);
        }
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => {
            if (enablePointerTilt) {
                window.removeEventListener('pointermove', handlePointerMove);
                document.removeEventListener('pointerleave', handlePointerLeave);
            }
            window.removeEventListener('scroll', handleScroll);
        };
    }, [enablePointerTilt]);

    useFrame(({ camera }, delta) => {
        if (!groupRef.current) return;
        const ease = 1 - Math.pow(0.001, Math.min(delta, 0.05));
        const pointer = reducedMotion || !enablePointerTilt ? { x: 0, y: 0 } : pointerTarget.current;
        const scroll = reducedMotion ? 0 : scrollTarget.current;
        const targetRotationX = pointer.y * 0.12;
        const targetRotationY = pointer.x * 0.18;

        groupRef.current.rotation.x = THREE.MathUtils.lerp(
            groupRef.current.rotation.x,
            targetRotationX,
            ease,
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
            groupRef.current.rotation.y,
            targetRotationY,
            ease,
        );
        groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, 0, ease);
        groupRef.current.position.y = THREE.MathUtils.lerp(
            groupRef.current.position.y,
            -scroll * 0.35,
            ease,
        );
        groupRef.current.position.z = THREE.MathUtils.lerp(
            groupRef.current.position.z,
            -scroll * 0.25,
            ease,
        );
        const scale = 1 + scroll * 0.03;
        groupRef.current.scale.setScalar(
            THREE.MathUtils.lerp(groupRef.current.scale.x, scale, ease),
        );
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, 7.6 - scroll * 0.5, ease);
        camera.lookAt(0, 0, 0);
    });

    const floatingElements = (
        <group>
            <mesh position={[-1.45, 1.55, 0.18]} rotation={[0.4, 0.2, 0]}>
                <torusGeometry args={[0.2, 0.04, 12, 32]} />
                <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={0.35} roughness={0.25} />
            </mesh>
            <mesh position={[1.55, -1.45, -0.15]} rotation={[0.2, 0.6, 0.4]}>
                <octahedronGeometry args={[0.18, 0]} />
                <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={0.25} transparent opacity={0.8} />
            </mesh>
            <mesh position={[1.55, 1.5, -0.3]} rotation={[0.2, 0.4, 0]}>
                <icosahedronGeometry args={[0.14, 0]} />
                <meshStandardMaterial color="#1f2937" metalness={0.7} roughness={0.2} />
            </mesh>
        </group>
    );

    return (
        <group ref={groupRef}>
            {reducedMotion ? floatingElements : (
                <Float speed={0.45} rotationIntensity={0.14} floatIntensity={0.18}>
                    {floatingElements}
                </Float>
            )}
            <RoundedBox args={[3.38, 4.18, 0.22]} radius={0.18} smoothness={5} castShadow>
                <meshStandardMaterial color="#111827" metalness={0.65} roughness={0.25} />
            </RoundedBox>
            <mesh position={[0, 0, 0.125]} castShadow>
                <planeGeometry args={[3.04, 3.8]} />
                <meshStandardMaterial map={texture} roughness={0.38} metalness={0.08} />
            </mesh>
            <mesh position={[0, 0, -0.15]} receiveShadow>
                <planeGeometry args={[3.58, 4.38]} />
                <meshStandardMaterial color="#00ff88" transparent opacity={0.12} roughness={0.7} />
            </mesh>
        </group>
    );
};

const Hero = () => {
    const reducedMotion = useReducedMotion();
    const [isFinePointer, setIsFinePointer] = useState(true);

    useEffect(() => {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
        const mq = window.matchMedia('(pointer: fine)');
        const update = () => setIsFinePointer(mq.matches);
        update();
        if (typeof mq.addEventListener === 'function') {
            mq.addEventListener('change', update);
            return () => mq.removeEventListener('change', update);
        }
        return undefined;
    }, []);

    return (
        <section
            name="home"
            className="relative w-full min-h-[100svh] bg-dark cyber-grid overflow-hidden flex items-center pt-24 pb-16 lg:pt-20 lg:pb-12"
        >
            <motion.div
                animate={reducedMotion ? undefined : { scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-neon/20 rounded-full blur-[100px] pointer-events-none z-0"
            />
            <motion.div
                animate={reducedMotion ? undefined : { scale: [1, 1.5, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none z-0"
            />

            <div className="relative z-10 w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] gap-8 lg:gap-12 items-center w-full">
                    {/* Text Column */}
                    <div className="order-2 lg:order-1 relative z-20 flex flex-col justify-center text-center lg:text-left pointer-events-auto">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0, x: -50 },
                                visible: { opacity: 1, x: 0, transition: { staggerChildren: 0.1, duration: 0.8 } }
                            }}
                        >
                            <motion.span variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }} className="text-neon font-mono text-base sm:text-lg mb-3 sm:mb-4 block tracking-widest">
                                &lt;HELLO_WORLD /&gt;
                            </motion.span>
                            <motion.h2 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="text-4xl sm:text-6xl xl:text-7xl font-bold font-display text-textPrimary mb-4 leading-tight">
                                I'm <span className="text-neon relative border-b-4 border-transparent hover:border-neon transition-all cursor-default">T. Karthikeyan</span>
                            </motion.h2>
                            <motion.h3 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="text-xl sm:text-2xl xl:text-3xl font-medium text-textSecondary mb-5 sm:mb-6 font-display">
                                Full Stack Developer <span className="text-neon">|</span> AI &amp; Cybersecurity
                            </motion.h3>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1, duration: 1 }}
                            className="text-textSecondary py-3 sm:py-4 max-w-lg mx-auto lg:mx-0 text-base sm:text-lg font-light leading-relaxed border-l-2 border-neon/50 pl-4 bg-gradient-to-r from-neon/5 to-transparent rounded-r-md"
                        >
                            "Turning ideas into secure, modern web experiences."
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2, duration: 0.7 }}
                            className="relative z-30 pointer-events-auto flex flex-wrap gap-3 sm:gap-5 justify-center lg:justify-start mt-6 sm:mt-8"
                        >
                            <Link
                                to="projects"
                                smooth={true}
                                duration={500}
                                className="btn-primary cursor-pointer group"
                            >
                                View Projects
                                <span className="ml-2 group-hover:translate-x-1 duration-300">
                                    <FaArrowRight />
                                </span>
                            </Link>
                            <a
                                href="/resume.pdf"
                                download="T_Karthikeyan_Resume.pdf"
                                className="btn-outline inline-flex items-center cursor-pointer"
                            >
                                Download CV
                                <FaDownload className="ml-2" size={14} />
                            </a>
                            <Link
                                to="contact"
                                smooth={true}
                                duration={500}
                                className="btn-outline cursor-pointer"
                            >
                                Contact Me
                            </Link>
                        </motion.div>
                    </div>

                    {/* 3D Portrait Column — dedicated container, never overlaps text */}
                    <div className="order-1 lg:order-2 relative z-10 w-full flex justify-center lg:justify-end pointer-events-none select-none">
                        <div className="relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[390px] xl:max-w-[430px] aspect-[4/5] overflow-hidden rounded-[2rem] pointer-events-none">
                            <ErrorBoundary fallback={portraitFallback}>
                            <Canvas
                                camera={{ position: [0, 0, 7.6], fov: 42 }}
                                dpr={[1, 1.5]}
                                shadows
                                frameloop="always"
                                gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                                fallback={portraitFallback}
                                style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
                            >
                                <ambientLight intensity={0.75} />
                                <directionalLight position={[4, 5, 6]} intensity={1.35} castShadow />
                                <pointLight position={[-4, 2, 5]} intensity={0.7} color="#00ff88" />
                                <Suspense fallback={null}>
                                    <PortraitScene
                                        reducedMotion={Boolean(reducedMotion)}
                                        enablePointerTilt={isFinePointer && !reducedMotion}
                                    />
                                </Suspense>
                            </Canvas>
                            </ErrorBoundary>
                        </div>
                    </div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 2, duration: 2, repeat: Infinity }}
                className="hidden lg:flex absolute bottom-6 w-full justify-center z-10 pointer-events-none"
            >
                <div className="w-[30px] h-[50px] rounded-3xl border-2 border-textSecondary flex justify-center p-2">
                    <motion.div
                        animate={{ y: [0, 15, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-1.5 h-1.5 bg-neon rounded-full mb-1"
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
