import { useState } from 'react'
import PlanPage from './pages/PlanPage'
import PracticePage from './pages/PracticePage'

export default function App() {
  const [tab, setTab] = useState('plan')

  return (
    <>
      <nav className="app-nav">
        <button
          className={'nav-tab' + (tab === 'plan' ? ' active' : '')}
          onClick={() => setTab('plan')}
        >
          🌊 成長計畫
        </button>
        <button
          className={'nav-tab' + (tab === 'practice' ? ' active' : '')}
          onClick={() => setTab('practice')}
        >
          📚 練習題庫
        </button>
      </nav>
      {tab === 'plan' ? <PlanPage /> : <PracticePage />}
    </>
  )
}
