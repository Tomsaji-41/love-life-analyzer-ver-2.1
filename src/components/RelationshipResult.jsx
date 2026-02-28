import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { getImagePath } from '../utils/imageUtils'

const RelationshipResult = ({ onBack, resultData }) => {
  const [showResult, setShowResult] = useState(false)
  const percentage = resultData.percentage || 94

  useEffect(() => {
    setShowResult(true)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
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

  const shareOnInstagram = () => {
    const text = `Our relationship is ${percentage}% Perfect! 💕 Find out yours!`
    window.open(`https://www.instagram.com/`, '_blank')
  }

  return (
    <div className="relative min-h-screen w-full">
      {/* Background Image - Left Side */}
      <div className="background-container">
        <img 
          src={getImagePath('couple')} 
          alt="Couple Background" 
          className="background-full"
        />
      </div>
      
      {/* Right Side Content */}
      <div className="content-container flex flex-col justify-between p-8 overflow-y-auto">
        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 flex items-center justify-center"
        >
          {/* Result Card */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-8 text-center w-full max-w-md"
          >
          {/* Status Icon */}
          <motion.div
            variants={itemVariants}
            className="text-8xl mb-6"
          >
            💕
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-white mb-6 text-glow"
          >
            Relationship Analysis
          </motion.h1>

          {/* Main Result */}
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            {showResult && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="space-y-4"
              >
                <div className="relative w-48 h-48 mx-auto">
                  {/* Circular Progress */}
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="12"
                      fill="none"
                    />
                    <motion.circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="url(#gradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 88}`}
                      strokeDashoffset={`${2 * Math.PI * 88 * (1 - percentage / 100)}`}
                      transition={{ duration: 2, ease: 'easeInOut' }}
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#f97316" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Percentage Text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-white">
                        {percentage}%
                      </div>
                      <div className="text-white/80">Perfect</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Compatibility Metrics */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 gap-4 mb-8"
          >
            <div className="glass-card p-4">
              <div className="text-2xl mb-2">💝</div>
              <div className="text-white/90 font-semibold">Love</div>
              <div className="text-white/70 text-sm">98% Match</div>
            </div>
            <div className="glass-card p-4">
              <div className="text-2xl mb-2">🤝</div>
              <div className="text-white/90 font-semibold">Trust</div>
              <div className="text-white/70 text-sm">95% Match</div>
            </div>
            <div className="glass-card p-4">
              <div className="text-2xl mb-2">🎯</div>
              <div className="text-white/90 font-semibold">Goals</div>
              <div className="text-white/70 text-sm">92% Match</div>
            </div>
            <div className="glass-card p-4">
              <div className="text-2xl mb-2">💬</div>
              <div className="text-white/90 font-semibold">Communication</div>
              <div className="text-white/70 text-sm">91% Match</div>
            </div>
          </motion.div>

          {/* Quote */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-6 mb-8"
          >
            <p className="text-xl text-white/90 italic">
              "You two are writing a Malayalam love story 📖"
            </p>
          </motion.div>

          {/* Share Button */}
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={shareOnInstagram}
            className="glass-button w-full p-4 bg-gradient-to-r from-pink-500/20 to-red-500/20 text-white font-semibold"
          >
            Share on Instagram 📸
          </motion.button>
        </motion.div>
        </motion.div>

        {/* Bottom Buttons */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="pb-8"
        >
          <div className="flex gap-4">
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBack}
              className="glass-button flex-1 p-4 text-white font-semibold"
            >
              ← Back
            </motion.button>
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={shareOnInstagram}
              className="glass-button flex-1 p-4 bg-gradient-to-r from-pink-500/20 to-red-500/20 text-white font-semibold"
            >
              Share 📸
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default RelationshipResult
