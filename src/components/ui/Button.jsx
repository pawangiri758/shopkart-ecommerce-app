// Reusable button with a few visual variants used throughout the app.
// "primary" mimics the classic yellow "Add to Cart" button, "accent" mimics
// the orange "Buy Now" button.
function Button({
  children,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  onClick,
  ...rest
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed border'

  const variants = {
    primary:
      'bg-accent-400 border-[#a88734] text-navy-950 hover:bg-accent-500',
    accent:
      'bg-accent-600 border-[#a15c00] text-white hover:bg-accent-700',
    secondary: 'bg-gray-100 border-gray-200 text-gray-700 hover:bg-gray-200',
    outline: 'border-gray-300 text-gray-700 hover:bg-gray-50 bg-white',
    danger: 'bg-red-50 border-red-100 text-red-600 hover:bg-red-100',
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
