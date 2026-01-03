import React from 'react'
import { motion } from 'framer-motion'
import { Brain, School, Users, UtensilsCrossed, ArrowRight } from 'lucide-react'
import './AutomationProjects.css'

const AutomationProjects = () => {
    const projects = [
        {
            id: 1,
            title: 'RAG AI Agent',
            icon: <Brain />,
            description: 'Document-based intelligent query responder using embeddings, vector search & n8n',
            features: [
                'Document upload & processing',
                'Intelligent chunking',
                'Vector store integration',
                'Smart contextual answers',
                'Real-time query processing'
            ],
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            image: '🤖'
        },
        {
            id: 2,
            title: 'School Fee Handler Agent',
            icon: <School />,
            description: 'Automated fee reminders, notifications, logs & status updates',
            features: [
                'WhatsApp/SMS automation',
                'Smart scheduling system',
                'Database integration',
                'Payment tracking',
                'Parent notification system'
            ],
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            image: '🏫'
        },
        {
            id: 3,
            title: 'Lead Generation AI Agent',
            icon: <Users />,
            description: 'Automatically captures leads, verifies them, enriches data & sends to CRM',
            features: [
                'Multi-source lead capture',
                'Automated verification',
                'Data enrichment',
                'Lead scoring',
                'CRM integration'
            ],
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            image: '📊'
        },
        {
            id: 4,
            title: 'Restaurant Order Handler Agent',
            icon: <UtensilsCrossed />,
            description: 'Smart AI workflow for taking orders, sending confirmations & updating dashboard',
            features: [
                'Order automation',
                'Customer confirmations',
                'Real-time dashboard updates',
                'Kitchen notifications',
                'Delivery tracking'
            ],
            gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            image: '🍽️'
        }
    ]

    return (
        <section className="automation-projects" id="projects">
            <div className="projects-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="projects-header"
                >
                    <h2 className="section-title">n8n Automation Projects</h2>
                    <p className="section-subtitle">
                        Intelligent workflows that transform business operations
                    </p>
                </motion.div>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="project-card"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="project-image" style={{ background: project.gradient }}>
                                <span className="project-emoji">{project.image}</span>
                                <div className="project-icon-wrapper">
                                    {project.icon}
                                </div>
                            </div>

                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="project-features">
                                    <h4>Key Features:</h4>
                                    <ul>
                                        {project.features.map((feature, idx) => (
                                            <li key={idx}>
                                                <ArrowRight size={16} />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <motion.button
                                    className="project-button"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Learn More
                                    <ArrowRight size={18} />
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AutomationProjects
