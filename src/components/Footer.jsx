import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Github, Linkedin, Twitter } from 'lucide-react'
import './Footer.css'

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="footer-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="footer-content"
                >
                    <div className="footer-section">
                        <h3 className="footer-title">About Us</h3>
                        <p className="footer-text">
                            We build high-quality automation systems and mobile apps to help businesses grow.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h3 className="footer-title">Contact</h3>
                        <div className="contact-info">
                            <a href="mailto:mohammadrayyanali94@gmail.com" className="contact-item">
                                <Mail size={20} />
                                <span>mohammadrayyanali94@gmail.com</span>
                            </a>
                            <a href="tel:03708502964" className="contact-item">
                                <Phone size={20} />
                                <span>03708502964</span>
                            </a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h3 className="footer-title">Connect</h3>
                        <div className="social-links">
                            <motion.a
                                href="https://github.com/mohammadrayyan94"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-link"
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <Github size={24} />
                            </motion.a>
                            <motion.a
                                href="https://www.linkedin.com/in/mohammad-rayyan-ali-b62069323/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-link"
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <Linkedin size={24} />
                            </motion.a>
                            <motion.a
                                href="#"
                                className="social-link"
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <Twitter size={24} />
                            </motion.a>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="footer-bottom"
                >
                    <p>&copy; {new Date().getFullYear()} Mohammad Rayyan. All rights reserved.</p>
                </motion.div>
            </div>
        </footer>
    )
}

export default Footer
