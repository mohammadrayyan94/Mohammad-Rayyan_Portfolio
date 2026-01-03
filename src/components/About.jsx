import React from 'react'
import { motion } from 'framer-motion'
import { Bot, Workflow, Zap, Smartphone, Code, Database } from 'lucide-react'
import './About.css'

const About = () => {
    const aiSkills = [
        { icon: <Workflow />, name: 'n8n' },
        { icon: <Bot />, name: 'LLM Agents' },
        { icon: <Zap />, name: 'Workflows' },
        { icon: <Code />, name: 'Zapier Alternatives' },
        { icon: <Database />, name: 'Webhooks' },
        { icon: <Workflow />, name: 'Integrations' }
    ]

    const appSkills = [
        { icon: <Smartphone />, name: 'Flutter' },
        { icon: <Code />, name: 'Android Apps' },
        { icon: <Database />, name: 'Firebase' },
        { icon: <Zap />, name: 'API Integration' }
    ]

    return (
        <section className="about" id="about">
            <div className="about-container">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="about-card"
                >
                    <motion.div
                        className="floating-shape shape-1"
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 180, 360]
                        }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className="floating-shape shape-2"
                        animate={{
                            y: [0, 20, 0],
                            rotate: [360, 180, 0]
                        }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    />

                    <h2 className="section-title">About Me</h2>

                    <p className="about-bio">
                        I'm an AI automation engineer and app developer with hands-on experience building
                        intelligent n8n workflows, AI agents, and modern mobile apps. I specialize in helping
                        businesses automate their operations, improve workflows, and scale fast.
                    </p>

                    <div className="skills-section">
                        <div className="skill-category">
                            <h3 className="skill-category-title">
                                <Bot className="category-icon" />
                                AI & Automation
                            </h3>
                            <div className="skills-grid">
                                {aiSkills.map((skill, index) => (
                                    <motion.div
                                        key={skill.name}
                                        className="skill-item"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                    >
                                        <div className="skill-icon">{skill.icon}</div>
                                        <span>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="skill-category">
                            <h3 className="skill-category-title">
                                <Smartphone className="category-icon" />
                                App Development
                            </h3>
                            <div className="skills-grid">
                                {appSkills.map((skill, index) => (
                                    <motion.div
                                        key={skill.name}
                                        className="skill-item"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        whileHover={{ scale: 1.1, rotate: -5 }}
                                    >
                                        <div className="skill-icon">{skill.icon}</div>
                                        <span>{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default About
