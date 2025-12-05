import { useState, useEffect, useRef } from 'react'
import './TypingGame.css'

function TypingGame({ quotes, initialQuote, onBack }) {
  const [currentQuote, setCurrentQuote] = useState(initialQuote || '')
  const [input, setInput] = useState('')
  const [timeLeft, setTimeLeft] = useState(6)
  const [isGameOver, setIsGameOver] = useState(false)
  const [isGameStarted, setIsGameStarted] = useState(false)
  const [score, setScore] = useState(0)
  const [isSuccess, setIsSuccess] = useState(false)
  const inputRef = useRef(null)
  const timerRef = useRef(null)
  const autoNextTimerRef = useRef(null)
  const bgmRef = useRef(null)

  // 배경 음악 재생
  useEffect(() => {
    bgmRef.current = new Audio("/game.mp3")
    bgmRef.current.loop = true
    bgmRef.current.volume = 0.4
    
    const playAudio = async () => {
      try {
        await bgmRef.current.play()
      } catch (err) {
        console.log("오디오 자동 재생 실패:", err)
      }
    }
    
    playAudio()

    return () => {
      if (bgmRef.current) {
        bgmRef.current.pause()
        bgmRef.current.currentTime = 0
      }
    }
  }, [])

  // 초기 시작 로직: initialQuote가 있으면 바로 시작 준비
  useEffect(() => {
    if (initialQuote) {
      setCurrentQuote(initialQuote)
    } else if (quotes.length > 0 && !currentQuote) {
      // 문장이 없고 초기 문장도 없으면 랜덤 선택
      setCurrentQuote(quotes[Math.floor(Math.random() * quotes.length)])
    }
  }, [initialQuote, quotes])

  // 타이머 로직
  useEffect(() => {
    if (isGameStarted && !isGameOver && !isSuccess && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 0.1) {
            setIsGameOver(true)
            setIsGameStarted(false)
            return 0
          }
          return prev - 0.1
        })
      }, 100)
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isGameStarted, isGameOver, isSuccess])

  // 성공 후 3초 뒤 자동으로 다음 라운드로 넘어가기
  useEffect(() => {
    if (isSuccess && quotes.length > 0) {
      autoNextTimerRef.current = setTimeout(() => {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
        setCurrentQuote(randomQuote)
        setInput('')
        setTimeLeft(6)
        setIsGameOver(false)
        setIsSuccess(false)
        setIsGameStarted(true)
        
        setTimeout(() => {
          if (inputRef.current) {
            inputRef.current.focus()
          }
        }, 100)
      }, 3000)
    } else {
      if (autoNextTimerRef.current) {
        clearTimeout(autoNextTimerRef.current)
      }
    }

    return () => {
      if (autoNextTimerRef.current) {
        clearTimeout(autoNextTimerRef.current)
      }
    }
  }, [isSuccess, quotes])

  const startGame = () => {
    if (quotes.length === 0 && !currentQuote) return
    
    // 이미 문장이 설정되어 있으면(문장 선택으로 진입) 그 문장으로 시작
    // 아니면 랜덤 선택
    if (!currentQuote) {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
      setCurrentQuote(randomQuote)
    }
    
    setInput('')
    setTimeLeft(6)
    setIsGameOver(false)
    setIsSuccess(false)
    setIsGameStarted(true)
    
    // 입력 필드에 포커스
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }, 100)
  }

  const nextRound = () => {
    if (quotes.length === 0) return
    
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)]
    setCurrentQuote(randomQuote)
    setInput('')
    setTimeLeft(6)
    setIsGameOver(false)
    setIsSuccess(false)
    setIsGameStarted(true)
    
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }, 100)
  }

  const handleInputChange = (e) => {
    if (!isGameStarted || isGameOver || isSuccess) return
    
    const newInput = e.target.value
    setInput(newInput)
  }

  const handleKeyDown = (e) => {
    if (!isGameStarted || isGameOver || isSuccess) return
    
    // 엔터 키를 눌렀을 때만 성공 체크
    if (e.key === 'Enter') {
      if (input === currentQuote) {
        setIsSuccess(true)
        setIsGameStarted(false)
        setScore(prev => prev + 1)
        if (timerRef.current) {
          clearInterval(timerRef.current)
        }
      } else {
        // 입력이 일치하지 않으면 게임 오버
        setIsGameOver(true)
        setIsGameStarted(false)
        if (timerRef.current) {
          clearInterval(timerRef.current)
        }
      }
    }
  }

  const getProgressPercentage = () => {
    return (timeLeft / 6) * 100
  }

  return (
    <div className="typing-game-container">
      {/* 메인으로 돌아가기 버튼 */}
      <button className="back-to-main-button" onClick={onBack}>
        <span className="material-icons">arrow_back</span>
        메인으로
      </button>

      <div className="game-window">
        {/* 상단 안내 문구 */}
        <div className="instruction">
          <span className="material-icons triangle">keyboard_arrow_down</span>
          <span className="instruction-text">채팅창에 아래 문장을 입력하세요.</span>
          <span className="material-icons triangle">keyboard_arrow_down</span>
        </div>

        {/* 목표 문장 박스 */}
        <div className="target-box">
          <div className="target-text">{currentQuote || '문장을 불러오는 중...'}</div>
        </div>

        {/* 입력 박스 */}
        <div className="input-box">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="여기에 입력하세요..."
            disabled={!isGameStarted || isGameOver || isSuccess}
            className="input-field"
            autoFocus
          />
          {input.length > 0 && (
            <span className="cursor">|</span>
          )}
        </div>

        {/* 프로그레스바 */}
        <div className="progress-container">
          <div 
            className="progress-bar"
            style={{ 
              width: `${getProgressPercentage()}%`,
              backgroundColor: timeLeft < 2 ? '#ff4444' : timeLeft < 3 ? '#ffaa00' : '#4CAF50'
            }}
          />
          <div className="time-text">{timeLeft.toFixed(1)}초</div>
        </div>

        {/* 게임 상태 메시지 */}
        {!isGameStarted && !isGameOver && !isSuccess && (
          <div className="game-message">
            <button className="start-button" onClick={startGame}>
              <span className="material-icons" style={{marginRight: '8px'}}>play_arrow</span>
              게임 시작
            </button>
          </div>
        )}

        {isGameOver && (
          <div className="game-message game-over">
            <div className="message-text">
              <span className="material-icons" style={{fontSize: '40px', verticalAlign: 'middle', marginRight: '10px'}}>cancel</span>
              시간 초과! 게임 오버
            </div>
            <div className="score-text">점수: {score}</div>
            <button className="restart-button" onClick={startGame}>
              <span className="material-icons" style={{marginRight: '8px'}}>replay</span>
              다시 시작
            </button>
          </div>
        )}

        {isSuccess && (
          <div className="game-message game-success">
            <div className="message-text">
              <span className="material-icons" style={{fontSize: '40px', verticalAlign: 'middle', marginRight: '10px'}}>check_circle</span>
              성공!
            </div>
            <div className="score-text">점수: {score}</div>
            <div className="auto-next-text">3초 후 자동으로 다음 라운드로 이동합니다...</div>
            <button className="next-button" onClick={nextRound}>
              <span className="material-icons" style={{marginRight: '8px'}}>skip_next</span>
              다음 라운드
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TypingGame
