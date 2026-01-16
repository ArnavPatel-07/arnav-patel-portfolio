import React from 'react'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaSchool, FaUniversity } from 'react-icons/fa'
import './Education.css'

const Education = () => {
  const education = [
    {
      level: 'BTech CSE',
      specialization: 'Specialization in AIML',
      institution: 'UPES',
      location: 'Dehradun',
      year: '2023 - 2027',
      percentage: 'Pursuing',
      icon: FaUniversity,
      color: '#6366f1',
      description: 'Currently pursuing Bachelor of Technology in Computer Science and Engineering with specialization in Artificial Intelligence and Machine Learning'
    },
    {
      level: '12th Grade',
      specialization: 'CBSE Board',
      institution: 'St. Paul Senior Secondary School',
      location: 'Bihar',
      year: '2021 - 2023',
      percentage: '88.4%',
      icon: FaGraduationCap,
      color: '#8b5cf6',
      description: 'Completed Higher Secondary Education with excellent academic performance'
    },
    {
      level: '10th Grade',
      specialization: 'ICSE Board',
      institution: 'St. Pauls School',
      location: 'Bihar',
      year: '2019 - 2021',
      percentage: '88.6%',
      icon: FaSchool,
      color: '#ec4899',
      description: 'Completed Secondary Education with outstanding results'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 100
      }
    }
  }

  return (
    <section id="education" className="education">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">My academic journey</p>
        </motion.div>

        <motion.div
          className="education-timeline"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {education.map((edu, index) => {
            const IconComponent = edu.icon
            return (
              <motion.div
                key={edu.level}
                className="education-item"
                variants={itemVariants}
                whileHover={{ x: 10 }}
              >
                <div className="timeline-line" />
                <div className="education-icon-wrapper" style={{ borderColor: edu.color }}>
                  <IconComponent className="education-icon" style={{ color: edu.color }} />
                </div>
                <div className="education-content">
                  <div className="education-header">
                    <h3 className="education-level">{edu.level}</h3>
                    <span className="education-year">{edu.year}</span>
                  </div>
                  <p className="education-specialization">{edu.specialization}</p>
                  <p className="education-institution">{edu.institution}</p>
                  <p className="education-location">{edu.location}</p>
                  <div className="education-percentage">
                    <span className="percentage-label">Score:</span>
                    <span className="percentage-value" style={{ color: edu.color }}>
                      {edu.percentage}
                    </span>
                  </div>
                  <p className="education-description">{edu.description}</p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Education
