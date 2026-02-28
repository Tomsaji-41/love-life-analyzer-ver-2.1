import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { getImagePath } from './src/utils/imageUtils'

const LoadingScreenNew = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0)
  
  const loadingSteps = [
    "🔄 Scanning love matrix...",
    " Connecting NASA servers...",
    " Hacking ISS for cosmic data...",
    " Running Useless Algorithms.....",
    " Processing 1.2 quadrillion particles...",
    " Analysis complete!",
    " Connecting NASA servers...",
    " Hacking ISS for cosmic data...",
    " Running Useless Algorithms.....",
    " Processing 1.2 quadrillion particles...",
    " Analysis complete!"
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < loadingSteps.length - 1) {
          return prev + 1
        }
        return prev
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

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

  return (
    <div className="relative min-h-screen w-full">
      <div className="absolute inset-0">
        <img 
          src={getImagePath('loading')}
          alt="NASA Loading Background" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-amber-900/20 to-transparent" />
      
      <div className="relative z-10 min-h-screen w-full flex items-center justify-center p-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl mx-auto w-full text-center"
        >
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-amber-600/80 to-amber-800/60 flex items-center justify-center backdrop-blur-sm border border-amber-500/30">
              <span className="text-5xl font-bold text-white">NASA</span>
            </div>
            <p className="text-amber-200/90 text-sm mt-3 font-medium">Love Analysis Division</p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="space-y-4 mb-8"
          >
            {loadingSteps.map((step, index) => (
              <motion.div
                key={index}
                className={`text-left p-4 rounded-xl backdrop-blur-sm transition-all duration-300 ${
                  index <= currentStep 
                    ? 'bg-amber-700/30 text-amber-100 border border-amber-500/30' 
                    : 'bg-amber-900/20 text-amber-300/50 border border-amber-700/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{step.split(' ')[0]}</span>
                  <span className="text-sm">{step.split(' ').slice(1).join(' ')}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <div className="w-full bg-amber-900/40 rounded-full h-3 overflow-hidden backdrop-blur-sm border border-amber-700/30">
              <motion.div
                className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / loadingSteps.length) * 100}%` }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              />
            </div>
            <p className="text-amber-200/80 text-sm mt-2 font-medium">
              Step {currentStep + 1} of {loadingSteps.length} - {Math.round(((currentStep + 1) / loadingSteps.length) * 100)}%
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center"
          >
            <div className="flex gap-3">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-4 h-4 bg-amber-400 rounded-full shadow-lg shadow-amber-400/50"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default LoadingScreenNew