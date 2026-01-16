import React from 'react'
import { motion } from 'framer-motion'
import { 
  FaCode, 
  FaPython, 
  FaJava, 
  FaDatabase,
  FaHtml5,
  FaCss3Alt,
  FaJs
} from 'react-icons/fa'
import { SiSpringboot, SiMongodb, SiCplusplus } from 'react-icons/si'
import { DiMysql } from 'react-icons/di'
import './Skills.css'

const Skills = () => {
  const skills = [
    { name: 'C++', icon: SiCplusplus, color: '#00599C' },
    { name: 'Python', icon: FaPython, color: '#3776AB' },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E' },
    { name: 'Java', icon: FaJava, color: '#ED8B00' },
    { name: 'C', icon: FaCode, color: '#A8B9CC' },
    { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
    { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
    { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
    { name: 'SQL', icon: DiMysql, color: '#4479A1' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' }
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
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  }

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">Technologies I work with</p>
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skills.map((skill, index) => {
            const IconComponent = skill.icon
            return (
              <motion.div
                key={skill.name}
                className="skill-card"
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="skill-card-inner">
                  <div className="skill-icon-wrapper">
                    <IconComponent className="skill-icon" style={{ color: skill.color }} />
                  </div>
                  <h3 className="skill-name">{skill.name}</h3>
                </div>
                <div className="skill-glow" style={{ background: skill.color }} />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
