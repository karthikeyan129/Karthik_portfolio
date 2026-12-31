import React from 'react';
import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaGithub,
    FaGitAlt,
    FaJava,
    FaPython,
    FaNodeJs,
    FaDatabase,
    FaChartBar,
    FaSyncAlt,
    FaBrain,
    FaLayerGroup,
    FaFileExcel,
    FaCode,
    FaServer,
} from 'react-icons/fa';
import {
    SiTailwindcss,
    SiMongodb,
    SiExpress,
    SiDocker,
    SiKubernetes,
    SiJenkins,
    SiVercel,
    SiTerraform,
    SiClaude,
    SiOpenai,
    SiGooglegemini,
    SiGithubcopilot,
    SiJupyter,
    SiPandas,
    SiNumpy,
    SiTableau,
    SiPostman,
    SiPostgresql,
    SiFastapi,
} from 'react-icons/si';
import { motion } from 'framer-motion';

const Skills = () => {
    const categories = [
        {
            id: 'generative-ai',
            title: 'Generative AI',
            items: [
                { id: 'chatgpt', name: 'ChatGPT', icon: <SiOpenai className="text-emerald-300" size={40} /> },
                { id: 'claude', name: 'Claude', icon: <SiClaude className="text-orange-300" size={38} /> },
                { id: 'rag', name: 'RAG (Retrieval-Augmented Generation)', icon: <FaLayerGroup className="text-neon" size={38} /> },
                { id: 'llm', name: 'LLM (Large Language Models)', icon: <FaBrain className="text-purple-400" size={38} /> },
                { id: 'gemini', name: 'Gemini', icon: <SiGooglegemini className="text-blue-400" size={40} /> },
                { id: 'copilot', name: 'GitHub Copilot', icon: <SiGithubcopilot className="text-gray-200" size={40} /> },
            ],
        },
        {
            id: 'data-science-analytics',
            title: 'Data Science & Analytics',
            items: [
                { id: 'python', name: 'Python', icon: <FaPython className="text-yellow-400" size={40} /> },
                { id: 'sql', name: 'SQL', icon: <FaDatabase className="text-emerald-400" size={38} /> },
                { id: 'power-bi', name: 'Power BI', icon: <FaChartBar className="text-yellow-400" size={38} /> },
                { id: 'tableau', name: 'Tableau', icon: <SiTableau className="text-blue-300" size={40} /> },
                { id: 'excel', name: 'Microsoft Excel', icon: <FaFileExcel className="text-green-500" size={38} /> },
                { id: 'jupyter', name: 'Jupyter Notebook', icon: <SiJupyter className="text-orange-400" size={40} /> },
                { id: 'pandas', name: 'Pandas', icon: <SiPandas className="text-indigo-300" size={40} /> },
                { id: 'numpy', name: 'NumPy', icon: <SiNumpy className="text-sky-300" size={40} /> },
            ],
        },
        {
            id: 'devops-cloud',
            title: 'DevOps & Cloud',
            items: [
                { id: 'docker', name: 'Docker', icon: <SiDocker className="text-sky-400" size={40} /> },
                { id: 'kubernetes', name: 'Kubernetes', icon: <SiKubernetes className="text-blue-500" size={40} /> },
                { id: 'cicd', name: 'CI/CD Pipelines', icon: <FaSyncAlt className="text-neon" size={36} /> },
                { id: 'jenkins', name: 'Jenkins', icon: <SiJenkins className="text-red-400" size={40} /> },
                { id: 'vercel', name: 'Vercel', icon: <SiVercel className="text-white" size={36} /> },
                { id: 'terraform', name: 'Terraform', icon: <SiTerraform className="text-violet-400" size={38} /> },
            ],
        },
        {
            id: 'development-tools',
            title: 'Development Tools',
            items: [
                { id: 'git', name: 'Git', icon: <FaGitAlt className="text-orange-500" size={40} /> },
                { id: 'github', name: 'GitHub', icon: <FaGithub className="text-gray-300" size={40} /> },
                { id: 'vscode', name: 'VS Code', icon: <FaCode className="text-sky-400" size={38} /> },
                { id: 'postman', name: 'Postman', icon: <SiPostman className="text-orange-400" size={38} /> },
                { id: 'pgadmin', name: 'PgAdmin', icon: <SiPostgresql className="text-blue-400" size={38} /> },
            ],
        },
        {
            id: 'development-technologies',
            title: 'Development Technologies',
            items: [
                { id: 'html5', name: 'HTML5', icon: <FaHtml5 className="text-orange-500" size={40} /> },
                { id: 'css3', name: 'CSS3', icon: <FaCss3Alt className="text-blue-500" size={40} /> },
                { id: 'javascript', name: 'JavaScript', icon: <FaJs className="text-yellow-400" size={40} /> },
                { id: 'react', name: 'React', icon: <FaReact className="text-blue-400" size={40} /> },
                { id: 'java', name: 'Java', icon: <FaJava className="text-orange-600" size={40} /> },
                { id: 'nodejs', name: 'Node.js', icon: <FaNodeJs className="text-green-500" size={40} /> },
                { id: 'express', name: 'Express', icon: <SiExpress className="text-white" size={40} /> },
                { id: 'mongodb', name: 'MongoDB', icon: <SiMongodb className="text-green-400" size={40} /> },
                { id: 'tailwind', name: 'Tailwind', icon: <SiTailwindcss className="text-sky-400" size={40} /> },
                { id: 'rest-apis', name: 'REST APIs', icon: <FaServer className="text-neon" size={36} /> },
                { id: 'fastapi', name: 'FastAPI', icon: <SiFastapi className="text-emerald-400" size={38} /> },
            ],
        },
    ];

    return (
        <section
            name="skills"
            className="w-full min-h-screen bg-secondary text-textPrimary py-20 relative overflow-x-clip"
        >
            <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-neon to-transparent" />

            <div className="max-w-screen-lg mx-auto px-4 sm:px-6 flex flex-col justify-center w-full relative z-10">
                <div className="mb-10">
                    <motion.h2
                        initial={{ opacity: 1, y: -12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.4 }}
                        className="text-4xl font-bold font-display inline border-b-2 border-neon text-white"
                    >
                        Skills
                    </motion.h2>
                    <p className="py-5 text-textSecondary font-light">Technologies I work with</p>
                </div>

                <div className="space-y-12">
                    {categories.map((category) => (
                        <div key={category.id} data-skill-category={category.id}>
                            <h3 className="text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-neon mb-4 block">
                                {category.title}
                            </h3>
                            <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-5 text-center">
                                {category.items.map(({ id, name, icon }) => (
                                    <motion.div
                                        key={id}
                                        initial={{ opacity: 1, y: 12 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 'some' }}
                                        whileHover={{ scale: 1.04, y: -4, transition: { duration: 0.2 } }}
                                        transition={{ duration: 0.3, ease: 'easeOut' }}
                                        className="glass-card h-full py-5 px-3 rounded-lg hover:shadow-[0_0_20px_rgba(0,255,136,0.15)] hover:border-neon/50 duration-300 group flex flex-col items-center justify-center cursor-default bg-dark/40 border-white/5 relative"
                                    >
                                        <div className="absolute inset-0 bg-neon/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none" />
                                        <div className="flex items-center justify-center w-14 h-14 mb-2.5 group-hover:drop-shadow-[0_0_15px_rgba(0,255,136,0.75)] transition-all duration-300 relative z-10">
                                            {icon}
                                        </div>
                                        <p className="font-normal text-xs sm:text-sm leading-snug tracking-wide group-hover:text-neon transition-colors relative z-10">
                                            {name}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
