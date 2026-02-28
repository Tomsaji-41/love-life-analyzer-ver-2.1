import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { getImagePath } from '../utils/imageUtils'

const SingleResult = ({ onBack, resultData }) => {
  const [showResult, setShowResult] = useState(false)
  const days = resultData.days || 15000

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
    const text = `My soulmate arrives in ${days.toLocaleString()} DAYS! 🐌😂 Find out yours! 💕`
    window.open(`https://www.instagram.com/`, '_blank')
  }

  return (
    <div className="relative min-h-screen w-full">
      {/* Background Image - Left Side */}
      <div className="background-container">
        <img 
          src={getImagePath('single')} 
          alt="Single Background" 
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
            😭
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-white mb-6 text-glow"
          >
            Single Status Analysis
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
                <div className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  {days.toLocaleString()}
                </div>
                <div className="text-2xl md:text-3xl text-white">
                  DAYS
                </div>
                <div className="text-xl text-white/80">
                  Until your soulmate arrives 🐌😂
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Fun Facts */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 gap-4 mb-8"
          >
            <div className="glass-card p-4">
              <div className="text-3xl mb-2">⏰</div>
              <div className="text-white/80 text-sm">
                {Math.floor(days / 365)} years
              </div>
            </div>
            <div className="glass-card p-4">
              <div className="text-3xl mb-2">🌍</div>
              <div className="text-white/80 text-sm">
                {(days * 24).toLocaleString()} hours
              </div>
            </div>
          </motion.div>

          {/* Quote */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-6 mb-8"
          >
            <p className="text-xl text-white/90 italic">
              "Love finds you when you're busy loving yourself 💪"
            </p>
          </motion.div>

          {/* Share Button */}
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={shareOnInstagram}
            className="glass-button w-full p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white font-semibold"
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
              className="glass-button flex-1 p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white font-semibold"
            >
              Share 📸
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default SingleResult
