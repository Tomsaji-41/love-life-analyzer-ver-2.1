import { motion } from 'framer-motion'
import { useState } from 'react'
import { getImagePath } from '../utils/imageUtils'
import { useForm } from 'react-hook-form'

const Homepage = ({ onStatusSelect }) => {
  const { register, handleSubmit, watch } = useForm()
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10
      }
    }
  }

  const statusButtons = [
    { id: 'single', emoji: '😭', text: "I'm Single", color: 'from-purple-500/20 to-pink-500/20' },
    { id: 'relationship', emoji: '💕', text: 'In Relationship', color: 'from-pink-500/20 to-red-500/20' },
    { id: 'breakup', emoji: '💔', text: 'Recently Broke Up', color: 'from-red-500/20 to-orange-500/20' },
    { id: 'finding-love', emoji: '🔥', text: 'Trying to Find Love', color: 'from-orange-500/20 to-yellow-500/20' }
  ]

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4">
      {/* Background Image */}
      <div className="background-container">
        <img 
          src={getImagePath('home')} 
          alt="Background" 
          className="background-full"
        />
      </div>
      
      {/* Dark Overlay for better readability */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-4xl mx-auto"
      >
        {/* Title */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-8"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 text-glow">
            Love Life Analyzer
          </h1>
          <p className="text-xl md:text-2xl text-white/80">
            Discover Your Romantic Destiny ✨
          </p>
        </motion.div>

        {/* Form Section */}
        <motion.div
          variants={itemVariants}
          className="glass-card p-6 mb-8"
        >
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Gender</label>
                <select 
                  {...register('gender')}
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-white/40"
                >
                  <option value="">Select...</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-white/70 text-sm mb-2">Love Language</label>
                <select 
                  {...register('loveLanguage')}
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-white/40"
                >
                  <option value="">Select...</option>
                  <option value="words">Words of Affirmation</option>
                  <option value="acts">Acts of Service</option>
                  <option value="gifts">Receiving Gifts</option>
                  <option value="time">Quality Time</option>
                  <option value="touch">Physical Touch</option>
                </select>
              </div>
              
              <div>
                <label className="block text-white/70 text-sm mb-2">Date of Birth</label>
                <input 
                  type="date"
                  {...register('dob')}
                  className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-white/40"
                />
              </div>
            </div>
          </form>
        </motion.div>

        {/* Status Buttons */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {statusButtons.map((status) => (
            <motion.button
              key={status.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onStatusSelect(status.id)}
              className={`glass-button p-8 text-center bg-gradient-to-br ${status.color} hover:scale-105 transition-all duration-300`}
            >
              <div className="text-6xl mb-4">{status.emoji}</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {status.text}
              </h3>
              <p className="text-white/70">
                {status.id === 'single' && 'Find your soulmate timer'}
                {status.id === 'relationship' && 'Analyze your compatibility'}
                {status.id === 'breakup' && 'Track your healing journey'}
                {status.id === 'finding-love' && 'Optimize your dating success'}
              </p>
            </motion.button>
          ))}
        </motion.div>

        {/* Credits */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <p className="text-white/60 text-sm">
            Created by Tomahawk ❤️ for JCET students
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Homepage
