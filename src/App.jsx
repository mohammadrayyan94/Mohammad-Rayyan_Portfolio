import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import AutomationProjects from './components/AutomationProjects'
import AppProjects from './components/AppProjects'
import WhyChooseMe from './components/WhyChooseMe'
import Footer from './components/Footer'
import './App.css'

function App() {
    return (
        <div className="app">
            <div className="gradient-bg"></div>
            <div className="gradient-bg-2"></div>
            <Hero />
            <About />
            <AutomationProjects />
            <AppProjects />
            <WhyChooseMe />
            <Footer />
        </div>
    )
}

export default App
