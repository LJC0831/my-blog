import Sidebar from './Sidebar'
import ThemeToggle from './ThemeToggle'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { faBars, faSearch, faTimes } from '@fortawesome/free-solid-svg-icons'

export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [keyword, setKeyword] = useState('')
  const router = useRouter()
  
  useEffect(() => {
    const pushAd = () => {
      try {
        const adsbygoogle = window.adsbygoogle || []
        adsbygoogle.push({})
        adsbygoogle.push({})
      } catch (e) {}
    }

    if (window.adsbygoogle) {
      pushAd()
    } else {
      const timeout = setTimeout(pushAd, 1000)
      return () => clearTimeout(timeout)
    }
  }, [router.asPath])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const nextKeyword = keyword.trim()

    if (!nextKeyword) return

    router.push(`/board/searchList?keyword=${encodeURIComponent(nextKeyword)}`)
    setIsSearchOpen(false)
    setKeyword('')
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#f1f5f9] dark:bg-gray-950 transition-colors duration-500">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          aria-label="메뉴 열기"
        >
          <FontAwesomeIcon icon={faBars} className="w-5 h-5" />
        </button>
        <Link href="/" className="text-lg font-black tracking-tighter text-blue-600 dark:text-blue-400">
          LJC.LOG
        </Link>
        <button 
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          className="p-2 text-gray-500"
          aria-label="검색 열기"
        >
          <FontAwesomeIcon icon={faSearch} className="w-5 h-5" />
        </button>
      </header>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* Top Utility Bar (Desktop & Mobile Search) */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-end items-center gap-4 px-2">
              {/* Desktop Search Bar (Expandable) */}
              <form
                onSubmit={handleSearchSubmit}
                className={`hidden lg:flex items-center bg-white dark:bg-gray-900 rounded-full px-3 py-1.5 border border-gray-200 dark:border-gray-800 transition-all duration-300 ${isSearchOpen ? 'w-72 opacity-100' : 'w-10 opacity-0 overflow-hidden border-transparent bg-transparent'}`}
              >
                <FontAwesomeIcon icon={faSearch} className="text-gray-400 w-3.5 h-3.5 mr-2" />
                <input 
                  type="text" 
                  placeholder="검색어를 입력하세요"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="bg-transparent border-none outline-none text-xs w-full dark:text-white"
                />
                <button
                  type="submit"
                  className="ml-2 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={!keyword.trim()}
                  aria-label="검색"
                >
                  <FontAwesomeIcon icon={faSearch} className="w-3 h-3" />
                </button>
              </form>

              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="hidden lg:flex items-center justify-center text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors border-none outline-none focus:outline-none ring-0 focus:ring-0"
                aria-label={isSearchOpen ? '검색 닫기' : '검색 열기'}
              >
                <FontAwesomeIcon icon={isSearchOpen ? faTimes : faSearch} className="w-5 h-5" />
              </button>

              <div className="hidden lg:block w-px h-4 bg-gray-300 dark:bg-gray-800"></div>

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

            {/* Mobile-only Search Bar (Visible when toggled) */}
            {isSearchOpen && (
              <div className="lg:hidden bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm animate-in slide-in-from-top duration-200">
                <form onSubmit={handleSearchSubmit} className="flex items-center bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2">
                  <FontAwesomeIcon icon={faSearch} className="text-gray-400 w-4 h-4 mr-2" />
                  <input 
                    type="text" 
                    placeholder="검색어 입력"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="bg-transparent border-none outline-none text-sm w-full dark:text-white"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="ml-2 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={!keyword.trim()}
                    aria-label="검색"
                  >
                    <FontAwesomeIcon icon={faSearch} className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}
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
              2026 LJC.LOG
            </p>
          </footer>
        </div>
      </main>
    </div>
  )
}
