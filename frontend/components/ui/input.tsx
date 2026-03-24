import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => (
    <div>
      {label && <label className="cyber-label">{label}</label>}
      <input
        ref={ref}
        className={`cyber-input ${error ? 'border-cyber-red focus:border-cyber-red focus:ring-cyber-red/30' : ''} ${className}`}
        {...props}
      />
      {error && <p className="font-mono text-[10px] text-cyber-red mt-1">{error}</p>}
    </div>
  )
)
Input.displayName = 'Input'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, className = '', children, ...props }, ref) => (
    <div>
      {label && <label className="cyber-label">{label}</label>}
      <select ref={ref} className={`cyber-input ${className}`} {...props}>
        {children}
      </select>
    </div>
  )
)
Select.displayName = 'Select'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, className = '', ...props }, ref) => (
    <div>
      {label && <label className="cyber-label">{label}</label>}
      <textarea ref={ref} className={`cyber-input resize-y ${className}`} {...props} />
    </div>
  )
)
Textarea.displayName = 'Textarea'
