import { useState, useEffect } from 'react'
import { Trophy, Calendar, RefreshCw, MapPin } from 'lucide-react'
import { fixtures } from './data'

function App() {
  const [data, setData] = useState(fixtures)
  const [loading, setLoading] = useState(false)

  const handleRefresh = () => {
    setLoading(true)
    // Aladeen simulation of fetching data
    setTimeout(() => {
      setLoading(false)
    }, 800)
  }

  return (
    <div className="min-h-screen bg-gray-100 pb-10">
      {/* Header */}
      <header className="bg-wadiya-green text-white shadow-lg border-b-4 border-wadiya-gold">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <Trophy className="h-10 w-10 text-wadiya-gold" />
            <div>
              <h1 className="text-3xl font-bold tracking-tighter">Wadiya Scores</h1>
              <p className="text-wadiya-gold text-sm font-medium">Supreme Leader's Official Monitor</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
              <Calendar className="h-5 w-5 mr-2 text-wadiya-gold" />
              <span className="font-mono font-semibold">{data.date}</span>
            </div>
            <button 
              onClick={handleRefresh}
              className={`p-2 rounded-full bg-wadiya-gold text-wadiya-green hover:bg-white transition-all duration-300 ${loading ? 'animate-spin' : ''}`}
            >
              <RefreshCw className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.leagues.map((league) => (
            <div key={league.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  {league.name}
                </h2>
                <span className="text-xs font-bold px-2 py-1 bg-gray-200 rounded text-gray-600">
                  {league.matches.length} Matches
                </span>
              </div>
              <div className="divide-y divide-gray-100">
                {league.matches.map((match, idx) => (
                  <div key={idx} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-center">
                      <div className="flex-1 text-right">
                        <span className={`font-semibold text-lg ${match.score.split('-')[0] > match.score.split('-')[1] ? 'text-wadiya-green' : 'text-gray-800'}`}>
                          {match.home}
                        </span>
                      </div>
                      
                      <div className="px-4 flex flex-col items-center min-w-[100px]">
                        {match.status === 'Upcoming' ? (
                          <span className="bg-gray-100 text-gray-600 text-sm font-mono py-1 px-3 rounded-full">
                            {match.time}
                          </span>
                        ) : match.status === 'Live' ? (
                          <>
                            <span className="text-2xl font-bold font-mono text-wadiya-red animate-pulse">
                              {match.score}
                            </span>
                            <span className="text-[10px] uppercase font-bold text-wadiya-red mt-1">Live</span>
                          </>
                        ) : (
                          <>
                            <span className="text-2xl font-bold font-mono text-gray-800">
                              {match.score}
                            </span>
                            <span className="text-[10px] uppercase font-bold text-gray-500 mt-1">FT</span>
                          </>
                        )}
                      </div>

                      <div className="flex-1 text-left">
                        <span className={`font-semibold text-lg ${match.score.split('-')[1] > match.score.split('-')[0] ? 'text-wadiya-green' : 'text-gray-800'}`}>
                          {match.away}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Data provided by the Ministry of Information.</p>
        <p className="mt-1 font-mono text-xs">v1.0.0-ALADEEN</p>
      </footer>
    </div>
  )
}

export default App
