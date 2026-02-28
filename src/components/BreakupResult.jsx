import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { getImagePath } from '../utils/imageUtils'

const BreakupResult = ({ onBack, resultData }) => {
  const [showResult, setShowResult] = useState(false)
  const healingPercentage = resultData.healingPercentage || 87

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
    const text = `I'm ${healingPercentage}% healed and ready to glow up! ✨ Find your healing score!`
    window.open(`https://www.instagram.com/`, '_blank')
  }

  return (
    <div className="relative min-h-screen w-full">
      {/* Background Image - Left Side */}
      <div className="background-container">
        <img 
          src={getImagePath('broke-up')} 
          alt="Breakup Background" 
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
            💔
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-white mb-6 text-glow"
          >
            Healing Journey Analysis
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
                  {/* Healing Progress */}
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
                      stroke="url(#healingGradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 88}`}
                      strokeDashoffset={`${2 * Math.PI * 88 * (1 - healingPercentage / 100)}`}
                      transition={{ duration: 2, ease: 'easeInOut' }}
                    />
                    <defs>
                      <linearGradient id="healingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ef4444" />
                        <stop offset="100%" stopColor="#f97316" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Healing Text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-white">
                        {healingPercentage}%
                      </div>
                      <div className="text-white/80">Healed</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Healing Stages */}
          <motion.div
            variants={itemVariants}
            className="space-y-3 mb-8"
          >
            <div className="flex items-center justify-between glass-card p-3">
              <span className="text-white/80">Acceptance</span>
              <span className="text-green-400">✓ Complete</span>
            </div>
            <div className="flex items-center justify-between glass-card p-3">
              <span className="text-white/80">Self-Reflection</span>
              <span className="text-green-400">✓ Complete</span>
            </div>
            <div className="flex items-center justify-between glass-card p-3">
              <span className="text-white/80">Glow Up Phase</span>
              <span className="text-yellow-400">In Progress</span>
            </div>
            <div className="flex items-center justify-between glass-card p-3">
              <span className="text-white/80">Ready for Love</span>
              <span className="text-white/50">Coming Soon</span>
            </div>
          </motion.div>

          {/* Quote */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-6 mb-8"
          >
            <p className="text-xl text-white/90 italic">
              "The best revenge is glowing up ✨"
            </p>
          </motion.div>

          {/* Share Button */}
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={shareOnInstagram}
            className="glass-button w-full p-4 bg-gradient-to-r from-red-500/20 to-orange-500/20 text-white font-semibold"
          >
            Share Your Healing Journey 📸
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
              className="glass-button flex-1 p-4 bg-gradient-to-r from-red-500/20 to-orange-500/20 text-white font-semibold"
            >
              Share 📸
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default BreakupResult
