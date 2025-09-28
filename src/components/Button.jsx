// src/components/Button.jsx
export default function Button({ text, handleClick, disabled }) {
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={`f5 no-underline black bg-animate hover-bg-black hover-white inline-flex items-center pa3 ba border-box mr4 ${disabled ? 'o-50 not-allowed' : 'pointer'}`}
    >
      <span className="pl1">{text}</span>
    </button>
  )
}