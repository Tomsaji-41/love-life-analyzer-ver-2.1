import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { getImagePath } from '../utils/imageUtils'

const FindingLoveResult = ({ onBack, resultData }) => {
  const [showResult, setShowResult] = useState(false)
  const successPercentage = resultData.successPercentage || 82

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
    const text = `My dating success rate is ${successPercentage}%! 🔥 Find out yours!`
    window.open(`https://www.instagram.com/`, '_blank')
  }

  return (
    <div className="relative min-h-screen w-full">
      {/* Background Image - Left Side */}
      <div className="background-container">
        <img 
          src={getImagePath('finding-love')} 
          alt="Finding Love Background" 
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
            🔥
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-white mb-6 text-glow"
          >
            Dating Success Analysis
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
                  {/* Success Progress */}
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
                      stroke="url(#successGradient)"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 88}`}
                      strokeDashoffset={`${2 * Math.PI * 88 * (1 - successPercentage / 100)}`}
                      transition={{ duration: 2, ease: 'easeInOut' }}
                    />
                    <defs>
                      <linearGradient id="successGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f97316" />
                        <stop offset="100%" stopColor="#eab308" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Success Text */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-white">
                        {successPercentage}%
                      </div>
                      <div className="text-white/80">Success</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Dating Metrics */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 gap-4 mb-8"
          >
            <div className="glass-card p-4">
              <div className="text-2xl mb-2">😊</div>
              <div className="text-white/90 font-semibold">First Impression</div>
              <div className="text-white/70 text-sm">89% Great</div>
            </div>
            <div className="glass-card p-4">
              <div className="text-2xl mb-2">💬</div>
              <div className="text-white/90 font-semibold">Conversation</div>
              <div className="text-white/70 text-sm">85% Engaging</div>
            </div>
            <div className="glass-card p-4">
              <div className="text-2xl mb-2">🎯</div>
              <div className="text-white/90 font-semibold">Dating Skills</div>
              <div className="text-white/70 text-sm">78% Strong</div>
            </div>
            <div className="glass-card p-4">
              <div className="text-2xl mb-2">❤️</div>
              <div className="text-white/90 font-semibold">Love Potential</div>
              <div className="text-white/70 text-sm">92% High</div>
            </div>
          </motion.div>

          {/* Dating Tips */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-6 mb-8 text-left"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Your Dating Superpowers:</h3>
            <ul className="space-y-2 text-white/80">
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                Amazing conversation starter
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                Great sense of humor
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">✓</span>
                Authentic personality
              </li>
              <li className="flex items-center gap-2">
                <span className="text-yellow-400">→</span>
                Practice more confidence
              </li>
            </ul>
          </motion.div>

          {/* Quote */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-6 mb-8"
          >
            <p className="text-xl text-white/90 italic">
              "85% of love starts with awkward hellos 😅"
            </p>
          </motion.div>

          {/* Share Button */}
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={shareOnInstagram}
            className="glass-button w-full p-4 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 text-white font-semibold"
          >
            Share Your Success Rate 📸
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
              className="glass-button flex-1 p-4 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 text-white font-semibold"
            >
              Share 📸
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default FindingLoveResult
