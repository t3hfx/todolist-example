import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ToDoList from './pages/ToDoList'
import './index.css'
import './pages/ToDoList.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Не найден элемент #root')
}

createRoot(rootElement).render(
  <StrictMode>
    <ToDoList />
  </StrictMode>,
)
