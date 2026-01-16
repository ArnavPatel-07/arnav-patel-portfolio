import React from 'react'
import { motion } from 'framer-motion'
import { FaCode, FaBrain, FaRocket, FaTableTennis, FaChess, FaCompass } from 'react-icons/fa'
import './About.css'

const About = () => {
  const traits = [
    {
      icon: FaRocket,
      title: 'Enthusiastic Learner',
      description: 'Always eager to explore new technologies and expand my knowledge',
      color: '#6366f1'
    },
    {
      icon: FaCode,
      title: 'Coder',
      description: 'Passionate about writing clean, efficient, and scalable code',
      color: '#8b5cf6'
    },
    {
      icon: FaBrain,
      title: 'Logical Thinker',
      description: 'Strong analytical and problem-solving skills',
      color: '#ec4899'
    }
  ]

  const interests = [
    {
      icon: FaTableTennis,
      name: 'Badminton',
      color: '#6366f1'
    },
    {
      icon: FaChess,
      name: 'Chess',
      color: '#8b5cf6'
    },
    {
      icon: FaCompass,
      name: 'Exploring',
      color: '#ec4899'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  }

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Who I am and what I love</p>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-text">
            <p className="about-description">
              I'm <strong>Arnav Patel</strong>, a passionate developer from <strong>Bihar</strong> with a deep love for coding and technology. 
              I'm currently pursuing my BTech in Computer Science with specialization in Artificial Intelligence and Machine Learning at UPES, 
              graduating in 2027.
            </p>
            <p className="about-description">
              I'm enthusiastic about learning new things and constantly improving my skills. As a coder, I enjoy solving complex problems 
              and building innovative solutions. My logical thinking helps me approach challenges systematically and find efficient solutions.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="traits-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {traits.map((trait) => {
            const IconComponent = trait.icon
            return (
              <motion.div
                key={trait.title}
                className="trait-card"
                variants={itemVariants}
                whileHover={{ y: -10, rotateY: 5 }}
              >
                <div className="trait-icon-wrapper" style={{ background: `${trait.color}20`, borderColor: trait.color }}>
                  <IconComponent className="trait-icon" style={{ color: trait.color }} />
                </div>
                <h3 className="trait-title">{trait.title}</h3>
                <p className="trait-description">{trait.description}</p>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          className="interests-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="interests-title">Things I Love</h3>
          <div className="interests-grid">
            {interests.map((interest) => {
              const IconComponent = interest.icon
              return (
                <motion.div
                  key={interest.name}
                  className="interest-card"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="interest-icon-wrapper" style={{ background: `${interest.color}20` }}>
                    <IconComponent className="interest-icon" style={{ color: interest.color }} />
                  </div>
                  <span className="interest-name">{interest.name}</span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
