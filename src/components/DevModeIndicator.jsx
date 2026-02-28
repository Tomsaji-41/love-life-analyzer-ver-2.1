import { useState, useEffect } from 'react'

const DevModeIndicator = () => {
  const [isDev, setIsDev] = useState(false)
  const [localIP, setLocalIP] = useState('')
  const [ngrokUrl, setNgrokUrl] = useState('')

  useEffect(() => {
    const dev = process.env.NODE_ENV === 'development'
    setIsDev(dev)
    
    if (dev) {
      // Get local IP for other devices
      const getLocalIP = async () => {
        try {
          const response = await fetch('https://api.ipify.org?format=json')
          const data = await response.json()
          setLocalIP(data.ip)
        } catch (error) {
          setLocalIP('Check your IP')
        }
      }
      getLocalIP()
      
      // Check if ngrok is running
      const checkNgrok = async () => {
        try {
          const response = await fetch('http://127.0.0.1:4040/api/tunnels')
          const data = await response.json()
          if (data.tunnels && data.tunnels[0]) {
            setNgrokUrl(data.tunnels[0].public_url)
          }
        } catch (error) {
          // ngrok not running
        }
      }
      checkNgrok()
      
      // Check every 5 seconds
      const interval = setInterval(checkNgrok, 5000)
      return () => clearInterval(interval)
    }
  }, [])

  if (!isDev) return null

  return (
    <div className="fixed top-4 left-4 z-50 bg-green-500/90 text-white px-4 py-3 rounded-lg backdrop-blur-sm text-sm max-w-sm">
      <div className="flex flex-col gap-2">
        <span className="font-bold">🔧 Development Mode</span>
        
        <div className="flex flex-col gap-1">
          <div>
            <span className="text-xs opacity-75">Local:</span>
            <a 
              href="http://localhost:8000" 
              className="text-white underline hover:no-underline"
              target="_blank"
            >
              http://localhost:8000
            </a>
          </div>
          
          {localIP && localIP !== 'Check your IP' && (
            <div>
              <span className="text-xs opacity-75">Network:</span>
              <a 
                href={`http://${localIP}:8000`} 
                className="text-white underline hover:no-underline"
                target="_blank"
              >
                http://{localIP}:8000
              </a>
            </div>
          )}
          
          {ngrokUrl && (
            <div>
              <span className="text-xs opacity-75">Public (ngrok):</span>
              <a 
                href={ngrokUrl} 
                className="text-white underline hover:no-underline"
                target="_blank"
              >
                {ngrokUrl}
              </a>
            </div>
          )}
          
          <div>
            <span className="text-xs opacity-75">Production:</span>
            <a 
              href="https://tomsaji-41.github.io/love-life-analyser/" 
              className="text-white underline hover:no-underline"
              target="_blank"
            >
              GitHub Pages
            </a>
          </div>
        </div>
        
        <div className="text-xs opacity-75 mt-2">
          💡 Start ngrok: `ngrok http 8000`
        </div>
      </div>
    </div>
  )
}

export default DevModeIndicator
