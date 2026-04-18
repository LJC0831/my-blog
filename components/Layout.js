import Sidebar from './Sidebar'
import ThemeToggle from './ThemeToggle'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { faBars } from '@fortawesome/free-solid-svg-icons'

export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {}
  }, []);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#f1f5f9] dark:bg-gray-950 transition-colors duration-500">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <FontAwesomeIcon icon={faBars} className="w-5 h-5" />
        </button>
        <Link href="/" className="text-lg font-black tracking-tighter text-blue-600 dark:text-blue-400">
          LJC.LOG
        </Link>
        <div className="w-9" /> {/* balance spacing */}
      </header>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="flex-1 p-4 md:p-6 lg:p-8 lg:ml-0">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Desktop-only Utility Bar */}
          <div className="hidden lg:flex justify-end items-center gap-4 px-2">
            <a 
              href="https://github.com/LJC0831" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              title="GitHub"
            >
              <FontAwesomeIcon icon={faGithub} className="w-5 h-5" />
            </a>
            <div className="w-px h-4 bg-gray-300 dark:bg-gray-800"></div>
            <ThemeToggle />
          </div>

          {/* Main Content Card */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl lg:rounded-3xl p-5 md:p-8 lg:p-12 min-h-[calc(100vh-8rem)]">
            {children}
          </div>

          {/* Bottom Ad */}
          <div className="bg-white dark:bg-gray-900 rounded-xl p-4 overflow-hidden">
            <ins className="adsbygoogle"
                 style={{ display: 'block', textAlign: 'center' }}
                 data-ad-layout="in-article"
                 data-ad-format="fluid"
                 data-ad-client="ca-pub-4150138337602380"
                 data-ad-slot="content_bottom_ad_slot"></ins>
          </div>

          <footer className="py-4 text-center">
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest opacity-60">
              © 2026 LJC.LOG
            </p>
          </footer>
        </div>
      </main>
    </div>
  )
}
