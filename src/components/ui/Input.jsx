import { forwardRef } from 'react'

// Reusable text input with label + error message, designed to work
// directly with react-hook-form's register().
const Input = forwardRef(function Input(
  { label, error, type = 'text', className = '', ...rest },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-gray-700">{label}</label>
      )}
      <input
        ref={ref}
        type={type}
        className={`rounded-lg border px-3.5 py-2.5 text-sm text-gray-800 outline-none transition-colors focus:border-accent-600 focus:ring-2 focus:ring-accent-100 ${
          error ? 'border-red-400' : 'border-gray-300'
        } ${className}`}
        {...rest}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
})

export default Input
