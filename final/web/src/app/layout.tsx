// Общая раскладка всех страниц: шапка с меню, содержимое страницы, подвал.
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Header } from '@/components/Header'
import styles from './layout.module.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Высочайшие вершины мира',
  description: 'Каталог высочайших гор: горные системы, первовосходители и погода на вершине прямо сейчас.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <main>{children}</main>
        <footer className={styles.footer}>
          Данные о вершинах — из нашей базы · погода —{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener">
            Open-Meteo
          </a>
        </footer>
      </body>
    </html>
  )
}
