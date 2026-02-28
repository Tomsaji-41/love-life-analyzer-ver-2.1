import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { getImagePath } from '../utils/imageUtils'

const RoastScreen = ({ userData, status, resultData, onRestart }) => {
  const [currentMessage, setCurrentMessage] = useState(0)
  const [showFinalButton, setShowFinalButton] = useState(false)

  const generateRoastMessages = () => {
    const { name, age, college, department } = userData
    
    const baseMessages = {
      single: [
        `${age} years old and still single? Even your calculator has more partners than you! 😂`,
        `At ${college}'s ${department} department but can't calculate your own love life? 💀`,
        `${name}, your soulmate is playing hide and seek... but they forgot to tell you they're hiding forever! 🫠`,
        `NASA found water on Mars before you'll find love! 🚀💔`,
        `Your dating app profile has more crashes than Windows Vista! 💻😭`
      ],
      relationship: [
        `${age} and already in love? Did you bribe the universe or something? 🤔`,
        `${college}'s power couple? More like power-wasting-time-on-this-app couple! 💅`,
        `${name}, 94% perfect? The other 6% is probably your taste in movies! 🎬😂`,
        `You two are writing a Malayalam love story? More like a comedy script! 📖😆`,
        `94% compatibility... but 100% likely to argue over what to eat for dinner! 🍕💔`
      ],
      breakup: [
        `87% healed? The other 13% is still stalking their Instagram! 👀💀`,
        `${name}, glowing up? More like growing up... still single tho! ✨😂`,
        `The best revenge is glowing up? Yours is looking like a glowstick! 🪩😆`,
        `${college}'s most eligible bachelor... for the "still single" award! 🏆😭`,
        `87% healing... 13% still checking if they're dating your friend! 😅💔`
      ],
      'finding-love': [
        `82% success rate? The other 18% is your pickup lines! 😬💀`,
        `${name}, 85% of love starts with awkward hellos... yours start with awkward goodbyes! 👋😂`,
        `Dating success rate higher than your attendance percentage! 📈😆`,
        `${department} student but can't engineer a decent conversation? 🔧😭`,
        `82% success... if you count talking to yourself! 🗣️💀`
      ]
    }

    const motivationMessages = [
      `But hey, ${name}! At ${age} years old, you've got plenty of time! ⏰💪`,
      `Who needs love when you have ${college}'s WiFi? 📶❤️`,
      `${department} students are problem solvers... you'll solve this one too! 🔧✨`,
      `Remember, even Einstein was single... and he changed the world! 🧠💫`,
      `Your perfect match is out there... probably also taking this test! 📱😂`
    ]

    const finalMessages = [
      `Jokes aside, ${name}! You're awesome just as you are! 💕`,
      `Love will find you when you least expect it! 🌟`,
      `Focus on yourself, the right person will come along! 🎯`,
      `You're young, smart, and have your whole life ahead! 🚀`,
      `Remember: self-love is the best love! 💖`
    ]

    return [...baseMessages[status], ...motivationMessages, ...finalMessages]
  }

  const [messages] = useState(generateRoastMessages())

  useEffect(() => {
    if (currentMessage < messages.length - 1) {
      const timer = setTimeout(() => {
        setCurrentMessage(prev => prev + 1)
      }, 3000)
      return () => clearTimeout(timer)
    } else {
      setShowFinalButton(true)
    }
  }, [currentMessage, messages.length])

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
    hidden: { y: 30, opacity: 0 },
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

  const getMessageEmoji = (index) => {
    if (index < 5) return '😂' // Roast phase
    if (index < 10) return '💪' // Motivation phase
    return '💕' // Final positive phase
  }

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
      <div className="content-container flex flex-col justify-center p-8 overflow-y-auto">
        {/* Main Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-md mx-auto w-full text-center"
        >
        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-glow">
            The Truth About {userData.name}! 🔥
          </h1>
          <div className="apple-card p-4 inline-block">
            <p className="text-white/80">
              {userData.age} years • {userData.college} • {userData.department}
            </p>
          </div>
        </motion.div>

        {/* Message Display */}
        <motion.div
          key={currentMessage}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="apple-card p-8 mb-8"
        >
          <div className="text-6xl mb-4">
            {getMessageEmoji(currentMessage)}
          </div>
          <p className="text-2xl md:text-3xl text-white font-medium leading-relaxed">
            {messages[currentMessage]}
          </p>
        </motion.div>

        {/* Progress Indicator */}
        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <div className="flex justify-center gap-2">
            {messages.map((_, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{ 
                  scale: index <= currentMessage ? 1 : 0.5,
                  opacity: index <= currentMessage ? 1 : 0.3
                }}
                className={`w-2 h-2 rounded-full ${
                  index <= currentMessage ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
          <p className="text-white/60 text-sm mt-2">
            {currentMessage + 1} of {messages.length}
          </p>
        </motion.div>

        {/* Final Button */}
        {showFinalButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRestart}
              className="glass-button w-full p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white font-semibold"
            >
              Start New Analysis 🔄
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open(`https://www.instagram.com/`, '_blank')}
              className="glass-button w-full p-4 bg-gradient-to-r from-pink-500/20 to-orange-500/20 text-white font-semibold"
            >
              Share Results on Instagram 📸
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRestart}
              className="glass-button w-full p-4 bg-gradient-to-r from-green-500/20 to-blue-500/20 text-white font-semibold"
            >
              🏠 Home
            </motion.button>
          </motion.div>
        )}

        {/* Footer */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-8"
        >
          <p className="text-white/60 text-sm">
            Created by Tomahawk ❤️ for JCET students
          </p>
        </motion.div>
      </motion.div>
      </div>
    </div>
  )
}

export default RoastScreen
