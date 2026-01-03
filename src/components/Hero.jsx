import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Zap, Smartphone } from 'lucide-react'
import './Hero.css'

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-content"
                >
                    <motion.div
                        className="floating-icon icon-1"
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <Sparkles size={40} />
                    </motion.div>

                    <motion.div
                        className="floating-icon icon-2"
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    >
                        <Zap size={35} />
                    </motion.div>

                    <motion.div
                        className="floating-icon icon-3"
                        animate={{ y: [0, -18, 0] }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    >
                        <Smartphone size={38} />
                    </motion.div>

                    <motion.h1
                        className="hero-name"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Mohammad Rayyan
                    </motion.h1>

                    <motion.div
                        className="hero-titles"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <div className="title-item">
                            <Zap className="title-icon" size={24} />
                            <h2>AI Automation Specialist</h2>
                            <span className="title-sub">(n8n & AI Agents)</span>
                        </div>
                        <div className="title-divider"></div>
                        <div className="title-item">
                            <Smartphone className="title-icon" size={24} />
                            <h2>Mobile App Developer</h2>
                        </div>
                    </motion.div>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        I build powerful automations, intelligent AI agents, and production-ready mobile apps
                        that save time, boost business efficiency and 10× growth.
                    </motion.p>

                    <motion.div
                        className="hero-skills-highlight"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <div className="skill-highlight">
                            <Zap className="skill-icon" />
                            <div>
                                <h3>AI Automation Mastery</h3>
                                <p>I architect intelligent n8n workflows that eliminate repetitive tasks, connect your entire tech stack, and deploy AI agents that work 24/7. From lead qualification to customer support, I transform manual processes into self-running systems that scale with your business.</p>
                            </div>
                        </div>
                        <div className="skill-highlight">
                            <Smartphone className="skill-icon" />
                            <div>
                                <h3>Mobile Excellence</h3>
                                <p>I craft high-performance mobile applications using Flutter that deliver native experiences across platforms. Whether it's a customer-facing app or an internal tool, I build scalable solutions with clean architecture, seamless APIs, and interfaces users love.</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-cta"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                    >
                        <a href="#contact" className="cta-button primary">
                            <span>Let's Build Together</span>
                            <Sparkles size={18} />
                        </a>
                        <a href="#projects" className="cta-button secondary">
                            View My Work
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
