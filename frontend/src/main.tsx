import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './style.css'

const container = document.querySelector<HTMLDivElement>('#app')

if (!container) {
  throw new Error('Failed to find root element #app')
}

const root = createRoot(container)

root.render(React.createElement(App))
