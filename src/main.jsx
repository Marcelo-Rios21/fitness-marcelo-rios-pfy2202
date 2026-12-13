import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

async function bootstrap() {
  const { worker } = await import('./mocks/browser.js')

  await worker.start({
    onUnhandledRequest: 'bypass',
  })

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

bootstrap().catch((error) => {
  console.error(error)

  document.getElementById('root').textContent =
    'No fue posible iniciar la aplicación.'
})
