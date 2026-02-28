import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { getImagePath } from '../utils/imageUtils'

const LoadingScreen = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0)
  
  const loadingSteps = [
    "🔄 Scanning love matrix...",
    "💫 Analyzing cosmic patterns...",
    "🔍 Processing heart signals...",
    "⚙️ Running useless algorithms...",
    "⚗️ Calculating compatibility scores...",
    "🌟 Mapping romantic destiny...",
    "💕 Finalizing love predictions...",
    "✨ Analysis complete!"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < loadingSteps.length - 1) {
          return prev + 1
        }
        clearInterval(interval)
        return prev
      })
    }, 1500) // 1.5 seconds per step

    return () => clearInterval(interval)
  }, [])

  // Auto-complete after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 10000)

    return () => clearTimeout(timer)
  }, [onComplete])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10
      }
    }
  }

  const progressVariants = {
    hidden: { width: 0 },
    visible: {
      width: '100%',
      transition: {
        duration: 3.5,
        ease: 'easeInOut'
      }
    }
  }

  return (
    <div className="relative min-h-screen w-full flex">
      {/* Background Image - Left Side */}
      <div className="background-container">
        <img 
          src={getImagePath('home')} 
          alt="NASA Loading Background" 
          className="background-full"
        />
      </div>
      
      {/* Right Side Content */}
      <div className="w-1/2 flex flex-col justify-center p-8 bg-black/60">
        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-md mx-auto w-full text-center"
        >
          {/* NASA Logo */}
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-4xl font-bold text-white">NASA</span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold text-white mb-8"
          >
            Love Matrix Analysis
          </motion.h1>

          {/* Progress Bar */}
          <motion.div
            variants={itemVariants}
            className="w-full h-2 bg-white/10 rounded-full mb-8 overflow-hidden"
          >
            <motion.div
              variants={progressVariants}
              className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
            />
          </motion.div>

          {/* Loading Steps */}
          <motion.div
            variants={containerVariants}
            className="space-y-4 mb-8"
          >
            {loadingSteps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`loading-text text-lg ${
                  index <= currentStep 
                    ? 'text-white' 
                    : 'text-white/30'
                }`}
              >
                {step}
              </motion.div>
            ))}
          </motion.div>

          {/* Spinner */}
          <motion.div
            variants={itemVariants}
            className="w-16 h-16 mx-auto border-4 border-white/20 border-t-white rounded-full animate-spin"
          />

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-white/60 mt-8 text-sm"
          >
            Analyzing cosmic love patterns...
          </motion.p>

          {/* Animated Stars */}
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default LoadingScreen
