'use client'

import { useState, useEffect } from 'react'
import { X, Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-react'

interface ToastProps {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  message: string
  duration?: number
  onClose: (id: string) => void
}

function Toast({ id, type, message, duration = 3000, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id)
    }, duration)

    return () => clearTimeout(timer)
  }, [id, duration, onClose])

  const icons = {
    info: <Info className="w-5 h-5" />,
    success: <CheckCircle className="w-5 h-5" />,
    warning: <AlertTriangle className="w-5 h-5" />,
    error: <XCircle className="w-5 h-5" />
  }

  const colors = {
    info: 'bg-blue-600 border-blue-500',
    success: 'bg-green-600 border-green-500',
    warning: 'bg-yellow-600 border-yellow-500',
    error: 'bg-red-600 border-red-500'
  }

  return (
    <div className={`${colors[type]} text-white p-4 rounded-lg shadow-lg border flex items-center gap-3 min-w-80 animate-in slide-in-from-right-full`}>
      {icons[type]}
      <span className="flex-1">{message}</span>
      <button
        onClick={() => onClose(id)}
        className="text-white/80 hover:text-white transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

interface ToastState {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  message: string
  duration?: number
}

let toasts: ToastState[] = []
let listeners: Array<(toasts: ToastState[]) => void> = []

function addToast(toast: Omit<ToastState, 'id'>) {
  const id = Math.random().toString(36).substr(2, 9)
  toasts = [...toasts, { ...toast, id }]
  listeners.forEach(listener => listener(toasts))
}

function removeToast(id: string) {
  toasts = toasts.filter(toast => toast.id !== id)
  listeners.forEach(listener => listener(toasts))
}

export const toast = {
  info: (message: string, duration?: number) => addToast({ type: 'info', message, duration }),
  success: (message: string, duration?: number) => addToast({ type: 'success', message, duration }),
  warning: (message: string, duration?: number) => addToast({ type: 'warning', message, duration }),
  error: (message: string, duration?: number) => addToast({ type: 'error', message, duration })
}

export function ToastProvider() {
  const [currentToasts, setCurrentToasts] = useState<ToastState[]>([])

  useEffect(() => {
    const listener = (newToasts: ToastState[]) => {
      setCurrentToasts(newToasts)
    }
    
    listeners.push(listener)
    
    return () => {
      listeners = listeners.filter(l => l !== listener)
    }
  }, [])

  return (
    <div className="fixed top-4 right-4 z-[9999] space-y-2">
      {currentToasts.map(toast => (
        <Toast
          key={toast.id}
          id={toast.id}
          type={toast.type}
          message={toast.message}
          duration={toast.duration}
          onClose={removeToast}
        />
      ))}
    </div>
  )
}