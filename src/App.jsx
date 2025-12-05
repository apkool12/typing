import { useState, useEffect } from 'react'
import TypingGame from './components/TypingGame'
import MainMenu from './components/MainMenu'
import QuoteList from './components/QuoteList'
import { parseQuotes } from './utils/parseQuotes'
import './App.css'

function App() {
  const [view, setView] = useState('main') // 'main', 'game', 'list'
  const [quotes, setQuotes] = useState([])
  const [selectedQuote, setSelectedQuote] = useState(null)

  useEffect(() => {
    // 앱 시작 시 문장 데이터 로드
    parseQuotes().then(loadedQuotes => {
      setQuotes(loadedQuotes)
    })
  }, [])

  const handleStartGame = () => {
    setSelectedQuote(null) // 랜덤 모드
    setView('game')
  }

  const handleShowList = () => {
    setView('list')
  }

  const handleSelectQuote = (quote) => {
    setSelectedQuote(quote)
    setView('game')
  }

  const handleBackToMain = () => {
    setView('main')
    setSelectedQuote(null)
  }

  return (
    <div className="app">
      {view === 'main' && (
        <MainMenu 
          onStart={handleStartGame} 
          onShowList={handleShowList} 
        />
      )}
      {view === 'list' && (
        <QuoteList 
          quotes={quotes} 
          onSelect={handleSelectQuote} 
          onBack={handleBackToMain} 
        />
      )}
      {view === 'game' && (
        <TypingGame 
          quotes={quotes} 
          initialQuote={selectedQuote} 
          onBack={handleBackToMain} 
        />
      )}
    </div>
  )
}

export default App
