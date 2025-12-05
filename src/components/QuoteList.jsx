import React from 'react'
import './QuoteList.css'

function QuoteList({ quotes, onSelect, onBack }) {
  return (
    <div className="quote-list-container">
      <div className="list-window">
        <div className="list-header">
          <h2 className="list-title">문장 선택</h2>
          <button className="close-button" onClick={onBack}>
            <span className="material-icons">close</span>
          </button>
        </div>
        
        <div className="quotes-scroll-area">
          {quotes.map((quote, index) => (
            <div 
              key={index} 
              className="quote-item"
              onClick={() => onSelect(quote)}
            >
              <span className="quote-number">{index + 1}.</span>
              <span className="quote-content">{quote}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default QuoteList

