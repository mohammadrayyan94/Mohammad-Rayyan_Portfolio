import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink, Code2, Star } from 'lucide-react'
import './AppProjects.css'

const AppProjects = () => {
    const [repos, setRepos] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch('https://api.github.com/users/mohammadrayyan94/repos?sort=updated&per_page=10')
            .then(res => res.json())
            .then(data => {
                const filteredRepos = data.filter(repo =>
                    !repo.fork &&
                    repo.name.toLowerCase() !== 'business-web-n8n'
                )
                setRepos(filteredRepos)
                setLoading(false)
            })
            .catch(err => {
                console.error('Error fetching repos:', err)
                setLoading(false)
            })
    }, [])

    const getTechStack = (repo) => {
        const techs = []
        if (repo.language) techs.push(repo.language)
        if (repo.topics && repo.topics.length > 0) {
            techs.push(...repo.topics.slice(0, 3))
        }
        return techs
    }

    return (
        <section className="app-projects" id="app-projects">
            <div className="app-projects-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="app-projects-header"
                >
                    <h2 className="section-title">Mobile App Portfolio</h2>
                    <p className="section-subtitle">
                        Production-ready applications built with modern technologies
                    </p>
                </motion.div>

                {loading ? (
                    <div className="loading-state">
                        <div className="loader"></div>
                        <p>Loading projects from GitHub...</p>
                    </div>
                ) : (
                    <div className="app-projects-grid">
                        {repos.map((repo, index) => (
                            <motion.div
                                key={repo.id}
                                className="app-card"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                            >
                                <div className="app-card-header">
                                    <div className="app-icon">
                                        <Code2 size={32} />
                                    </div>
                                    {repo.stargazers_count > 0 && (
                                        <div className="app-stars">
                                            <Star size={16} />
                                            <span>{repo.stargazers_count}</span>
                                        </div>
                                    )}
                                </div>

                                <h3 className="app-title">{repo.name}</h3>
                                <p className="app-description">
                                    {repo.description || 'A mobile application project showcasing modern development practices'}
                                </p>

                                {getTechStack(repo).length > 0 && (
                                    <div className="app-tech-stack">
                                        <h4>Tech Stack:</h4>
                                        <div className="tech-tags">
                                            {getTechStack(repo).map((tech, idx) => (
                                                <span key={idx} className="tech-tag">{tech}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="app-meta">
                                    <span className="app-updated">
                                        Updated: {new Date(repo.updated_at).toLocaleDateString()}
                                    </span>
                                </div>

                                <div className="app-actions">
                                    <a
                                        href={repo.html_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="app-button github"
                                    >
                                        <Github size={18} />
                                        <span>View Code</span>
                                    </a>
                                    {repo.homepage && (
                                        <a
                                            href={repo.homepage}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="app-button demo"
                                        >
                                            <ExternalLink size={18} />
                                            <span>Live Demo</span>
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}

export default AppProjects
