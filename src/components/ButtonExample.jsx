import { useState } from 'react'
import './ButtonExample.css'

function ButtonExample({ label = 'Click me', variant = 'primary', disabled = false, onClick }) {
  const [clickCount, setClickCount] = useState(0)

  function handleClick(e) {
    if (disabled) return
    setClickCount((c) => c + 1)
    if (onClick) onClick(e)
  }

  return (
    <div className="button-example-wrapper">
      <button
        className={`button-example button-example--${variant}`}
        disabled={disabled}
        onClick={handleClick}
      >
        {label}
      </button>
      <span className="button-example-count">
        Clicks: {clickCount}
      </span>
    </div>
  )
}

export default ButtonExample
