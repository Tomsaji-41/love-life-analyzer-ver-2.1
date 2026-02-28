import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { useState, useEffect } from 'react'
import { getImagePath } from '../utils/imageUtils'

const HomeScreen1 = ({ onNext, userData, setUserData }) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: userData
  })
  
  const [isAnimating, setIsAnimating] = useState(false)
  const [calculatedAge, setCalculatedAge] = useState(null)

  // Watch DOB changes to calculate age
  const dob = watch('dob')
  
  useEffect(() => {
    if (dob && dob.length >= 4) { // Only calculate if year (YYYY) is entered
      const birthDate = new Date(dob)
      const today = new Date()
      let age = today.getFullYear() - birthDate.getFullYear()
      const monthDiff = today.getMonth() - birthDate.getMonth()
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--
      }
      
      setCalculatedAge(age)
    } else {
      setCalculatedAge(null)
    }
  }, [dob])

  const onSubmit = (data) => {
    // Validate age is between 16 and 70
    if (calculatedAge < 16) {
      alert('You must be at least 16 years old to use this app!')
      return
    }
    if (calculatedAge > 70) {
      alert('Maximum age limit is 70 years!')
      return
    }
    
    setIsAnimating(true)
    setUserData({ ...data, age: calculatedAge })
    setTimeout(() => {
      onNext()
    }, 500)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      // Move to next input or submit if on last input
      const form = e.currentTarget.form
      const inputs = Array.from(form.querySelectorAll('input, select'))
      const index = inputs.indexOf(e.target)
      if (index < inputs.length - 1) {
        inputs[index + 1].focus()
      } else {
        // On last input, submit the form
        handleSubmit(onSubmit)()
      }
    }
  }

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
          {/* Logo/Title */}
          <motion.div
            variants={itemVariants}
            className="text-center mb-8"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
              <span className="text-3xl">💕</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 text-glow">
              Love Life Analyzer
            </h1>
            <p className="text-lg text-white/80">
              Discover your romantic destiny
            </p>
          </motion.div>

        {/* Form Card */}
        <motion.form
          variants={itemVariants}
          onSubmit={handleSubmit(onSubmit)}
          className="apple-card p-6 space-y-4 max-h-[70vh] overflow-y-auto"
        >
          <div>
            <label className="block text-white/90 text-sm font-medium mb-2">
              Your Name
            </label>
            <input
              {...register('name', { required: 'Name is required' })}
              type="text"
              placeholder="Enter your name"
              className="apple-input w-full p-3 text-white placeholder-white/50"
              onKeyDown={handleKeyDown}
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-white/90 text-sm font-medium mb-2">
              Date of Birth
            </label>
            <input
              {...register('dob', { required: 'Date of birth is required' })}
              type="date"
              max={new Date().toISOString().split('T')[0]}
              className="apple-input w-full p-3 text-white placeholder-white/50"
              onKeyDown={handleKeyDown}
            />
            {errors.dob && (
              <p className="text-red-400 text-sm mt-1">{errors.dob.message}</p>
            )}
          </div>

          {/* Calculated Age Display */}
          {calculatedAge && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`apple-card p-4 text-center ${
                calculatedAge < 16 || calculatedAge > 70 ? 'border border-red-500/50' : ''
              }`}
            >
              <div className="text-white/80 text-sm mb-1">Your Age</div>
              <div className={`text-3xl font-bold ${
                calculatedAge < 16 || calculatedAge > 70 ? 'text-red-400' : 'text-white'
              }`}>
                {calculatedAge} years
              </div>
              {calculatedAge < 16 && (
                <div className="text-red-400 text-xs mt-2">
                  Must be at least 16 years old
                </div>
              )}
              {calculatedAge > 70 && (
                <div className="text-red-400 text-xs mt-2">
                  Maximum age limit is 70 years
                </div>
              )}
            </motion.div>
          )}

          <div>
            <label className="block text-white/90 text-sm font-medium mb-2">
              Gender
            </label>
            <select
              {...register('gender', { required: 'Please select gender' })}
              className="apple-input w-full p-4 text-white"
              onKeyDown={handleKeyDown}
            >
              <option value="">Select gender...</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {errors.gender && (
              <p className="text-red-400 text-sm mt-1">{errors.gender.message}</p>
            )}
          </div>

          <div>
            <label className="block text-white/90 text-sm font-medium mb-2">
              College/University
            </label>
            <input
              {...register('college', { required: 'College is required' })}
              type="text"
              placeholder="Your college name"
              className="apple-input w-full p-3 text-white placeholder-white/50"
              onKeyDown={handleKeyDown}
            />
            {errors.college && (
              <p className="text-red-400 text-sm mt-1">{errors.college.message}</p>
            )}
          </div>

          <div>
            <label className="block text-white/90 text-sm font-medium mb-2">
              Department
            </label>
            <input
              {...register('department', { required: 'Department is required' })}
              type="text"
              placeholder="e.g., Computer Science, Mechanical..."
              className="apple-input w-full p-3 text-white placeholder-white/50"
              onKeyDown={handleKeyDown}
            />
            {errors.department && (
              <p className="text-red-400 text-sm mt-1">{errors.department.message}</p>
            )}
          </div>

          <motion.button
            type="submit"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isAnimating}
            className="glass-button w-full p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white font-semibold"
          >
            {isAnimating ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Processing...
              </span>
            ) : (
              'Continue to Analysis →'
            )}
          </motion.button>
        </motion.form>

        {/* Footer */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-6"
        >
          <p className="text-white/60 text-xs">
            Your data is secure and private 🔒
          </p>
        </motion.div>
      </motion.div>
      </div>
    </div>
  )
}

export default HomeScreen1
