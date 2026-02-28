import { motion } from 'framer-motion'
import { useState } from 'react'
import { getImagePath } from '../utils/imageUtils'

const HomeScreen2 = ({ onNext, userData }) => {
  const [selectedStatus, setSelectedStatus] = useState('')
  const [isAnimating, setIsAnimating] = useState(false)

  const handleStatusSelect = (status) => {
    setSelectedStatus(status)
    setIsAnimating(true)
    
    setTimeout(() => {
      onNext(status)
    }, 600)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 12
      }
    }
  }

  const statusOptions = [
    {
      id: 'single',
      emoji: '😭',
      title: "I'm Single",
      subtitle: 'Ready to find my soulmate',
      gradient: 'from-purple-500/30 to-pink-500/30',
      hoverGradient: 'from-purple-500/40 to-pink-500/40'
    },
    {
      id: 'relationship',
      emoji: '💕',
      title: 'In Relationship',
      subtitle: 'Analyzing our love story',
      gradient: 'from-pink-500/30 to-red-500/30',
      hoverGradient: 'from-pink-500/40 to-red-500/40'
    },
    {
      id: 'breakup',
      emoji: '💔',
      title: 'Recently Broke Up',
      subtitle: 'Healing and moving forward',
      gradient: 'from-red-500/30 to-orange-500/30',
      hoverGradient: 'from-red-500/40 to-orange-500/40'
    },
    {
      id: 'finding-love',
      emoji: '🔥',
      title: 'Trying to Find Love',
      subtitle: 'Optimizing my dating game',
      gradient: 'from-orange-500/30 to-yellow-500/30',
      hoverGradient: 'from-orange-500/40 to-yellow-500/40'
    }
  ]

  return (
    <div className="relative min-h-screen w-full">
      {/* Background Image - Left Side */}
      <div className="background-container">
        <img 
          src={getImagePath('home')} 
          alt="Background" 
          className="background-full"
        />
      </div>
      
      {/* Right Side Content */}
      <div className="content-container flex flex-col justify-center p-6 overflow-y-auto">
        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-sm mx-auto w-full"
        >
        {/* User Welcome */}
        <motion.div
          variants={itemVariants}
          className="text-center mb-8"
        >
          <div className="apple-card p-4 mb-6 inline-block">
            <p className="text-white/90 text-lg">
              Welcome, <span className="font-bold text-white">{userData.name}</span>! 👋
            </p>
            <p className="text-white/70 text-sm mt-1">
              {userData.age} years • {userData.college} • {userData.department}
            </p>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 text-glow">
            What's Your Love Status?
          </h1>
          <p className="text-lg text-white/80">
            Choose your current relationship situation
          </p>
        </motion.div>

        {/* Status Options Grid */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 gap-4 mb-8 max-h-[60vh] overflow-y-auto"
        >
          {statusOptions.map((status) => (
            <motion.button
              key={status.id}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleStatusSelect(status.id)}
              disabled={isAnimating}
              className={`relative p-6 rounded-2xl glass-card bg-gradient-to-br ${status.gradient} 
                hover:bg-gradient-to-br ${status.hoverGradient} 
                transition-all duration-300 text-left
                ${selectedStatus === status.id ? 'ring-2 ring-white/50' : ''}
                ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {/* Selection Indicator */}
              {selectedStatus === status.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-6 h-6 bg-white rounded-full flex items-center justify-center"
                >
                  <span className="text-black text-sm">✓</span>
                </motion.div>
              )}

              {/* Content */}
              <div className="flex items-start gap-4">
                <div className="text-5xl">{status.emoji}</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {status.title}
                  </h3>
                  <p className="text-white/80">
                    {status.subtitle}
                  </p>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          ))}
        </motion.div>

        {/* Processing Indicator */}
        {isAnimating && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="apple-card p-4 inline-block">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span className="text-white/90">Analyzing your love patterns...</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Footer */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-8"
        >
          <p className="text-white/60 text-sm">
            Advanced AI-powered analysis • Results in 4 seconds ⚡
          </p>
        </motion.div>
      </motion.div>
      </div>
    </div>
  )
}

export default HomeScreen2
