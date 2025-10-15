'use client'
import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode
}

export default function Button({ className = '', ...props }: Props) {
  return (
    <button
      {...props}
      className={
        'rounded-2xl px-4 py-2 border border-white/10 bg-gradient-to-r from-pink-500/30 to-sky-500/30 ' +
        'hover:from-pink-500/50 hover:to-sky-500/50 backdrop-blur transition ' + className
      }
    />
  )
}
