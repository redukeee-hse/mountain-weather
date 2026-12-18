import { useState } from 'react'
import ClimbersPage from './components/ClimbersPage'
import MountainsPage from './components/MountainsPage'
import RangesPage from './components/RangesPage'
import styles from './Admin.module.css'

const tabs = [
  { id: 'mountains', label: 'Вершины', Page: MountainsPage },
  { id: 'ranges', label: 'Горные системы', Page: RangesPage },
  { id: 'climbers', label: 'Альпинисты', Page: ClimbersPage },
]

export default function App() {
  const [activeTab, setActiveTab] = useState(tabs[0])
  const Page = activeTab.Page

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.catalog}>Вершины мира</div>
          <h1>Бэкофис</h1>
          <nav className={styles.tabs} aria-label="Разделы бэкофиса">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                aria-current={tab === activeTab ? 'page' : undefined}
                onClick={() => setActiveTab(tab)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <main className={styles.container}>
        <Page />
      </main>
    </>
  )
}
