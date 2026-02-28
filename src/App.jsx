
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HomeScreen1 from './components/HomeScreen1'
import HomeScreen2 from './components/HomeScreen2'
import LoadingScreenNew from './components/LoadingScreenNew'
import SingleResult from './components/SingleResult'
import RelationshipResult from './components/RelationshipResult'
import BreakupResult from './components/BreakupResult'
import FindingLoveResult from './components/FindingLoveResult'
import RoastScreen from './components/RoastScreen'

function App() {
  const [currentPage, setCurrentPage] = useState('home1')
  const [selectedStatus, setSelectedStatus] = useState('')
  const [showLoading, setShowLoading] = useState(false)
  const [userData, setUserData] = useState({})
  const [resultData, setResultData] = useState({})

  const handleHome1Next = () => {
    setCurrentPage('home2')
  }

  const handleStatusSelect = (status) => {
    setSelectedStatus(status)
    setCurrentPage('loading')
  }

  const handleLoadingComplete = () => {
    setCurrentPage(selectedStatus)
    
    // Generate result data based on status
    if (selectedStatus === 'single') {
      const days = Math.floor(Math.random() * 15000) + 7305
      setResultData({ days })
    } else if (selectedStatus === 'relationship') {
      setResultData({ percentage: 94 })
    } else if (selectedStatus === 'breakup') {
      setResultData({ healingPercentage: 87 })
    } else if (selectedStatus === 'finding-love') {
      setResultData({ successPercentage: 82 })
    }
  }

  const handleToRoast = () => {
    setCurrentPage('roast')
  }

  const handleRestart = () => {
    setCurrentPage('home1')
    setUserData({})
    setResultData({})
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        {currentPage === 'home1' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen w-full overflow-hidden"
          >
            <HomeScreen1 
              onNext={handleHome1Next} 
              userData={userData} 
              setUserData={setUserData}
            />
          </motion.div>
        )}
        
        {currentPage === 'home2' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen w-full overflow-hidden"
          >
            <HomeScreen2 
              onNext={handleStatusSelect}
              userData={userData}
            />
          </motion.div>
        )}
        
        {currentPage === 'loading' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen w-full overflow-hidden"
          >
            <LoadingScreenNew onComplete={handleLoadingComplete} />
          </motion.div>
        )}
        
        {currentPage === 'single' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen w-full overflow-hidden"
          >
            <SingleResult 
              onBack={handleToRoast} 
              resultData={resultData}
            />
          </motion.div>
        )}
        
        {currentPage === 'relationship' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen w-full overflow-hidden"
          >
            <RelationshipResult 
              onBack={handleToRoast} 
              resultData={resultData}
            />
          </motion.div>
        )}
        
        {currentPage === 'breakup' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen w-full overflow-hidden"
          >
            <BreakupResult 
              onBack={handleToRoast} 
              resultData={resultData}
            />
          </motion.div>
        )}
        
        {currentPage === 'finding-love' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen w-full overflow-hidden"
          >
            <FindingLoveResult 
              onBack={handleToRoast} 
              resultData={resultData}
            />
          </motion.div>
        )}
        
        {currentPage === 'roast' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen w-full overflow-hidden"
          >
            <RoastScreen 
              userData={userData}
              status={selectedStatus}
              resultData={resultData}
              onRestart={handleRestart}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
