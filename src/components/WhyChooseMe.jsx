import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Users, FileText, Shield, Star } from 'lucide-react'
import './WhyChooseMe.css'

const WhyChooseMe = () => {
    const reasons = [
        {
            icon: <CheckCircle2 />,
            title: 'Reliable Delivery',
            description: 'I complete projects on time with proper testing, ensuring every feature works flawlessly before deployment.'
        },
        {
            icon: <Users />,
            title: 'Team Collaboration',
            description: 'My team handles complex tasks with proper planning & consistency, bringing diverse expertise to every project.'
        },
        {
            icon: <FileText />,
            title: 'Transparent Workflow',
            description: 'You get updates & work logs regularly, with clear communication at every stage of development.'
        },
        {
            icon: <Shield />,
            title: 'Trustworthy Implementation',
            description: 'I build scalable, secure & clean working solutions that stand the test of time and growth.'
        },
        {
            icon: <Star />,
            title: 'High Client Satisfaction',
            description: 'I focus on results, not just tasks. Your success is my priority, and I deliver solutions that drive real business value.'
        }
    ]

    return (
        <section className="why-choose-me" id="why-choose">
            <div className="why-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="why-header"
                >
                    <h2 className="section-title">Why Choose Me</h2>
                    <p className="section-subtitle">
                        Professional excellence meets reliable execution
                    </p>
                </motion.div>

                <div className="reasons-grid">
                    {reasons.map((reason, index) => (
                        <motion.div
                            key={index}
                            className="reason-card"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <motion.div
                                className="reason-icon"
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                            >
                                {reason.icon}
                            </motion.div>
                            <h3 className="reason-title">{reason.title}</h3>
                            <p className="reason-description">{reason.description}</p>
                            <div className="reason-glow"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default WhyChooseMe
