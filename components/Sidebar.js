import Link from 'next/link'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Search01, login01 } from '../pages/api/Header_api'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHome, faFolder, faLock, faUnlock, faTimes, faRobot } from '@fortawesome/free-solid-svg-icons'

export default function Sidebar({ isOpen, onClose }) {
  const [categories, setCategories] = useState([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [authModal, setAuthModal] = useState(null)
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('blog_token')
    setIsLoggedIn(!!token)

    Search01().then((data) => {
      const filtered = data?.filter(cat => 
        cat.board_type !== 'intro' && 
        !cat.board_nm.includes('소개')
      ) || []
      setCategories(filtered)
    }).catch(() => {})
  }, [])

  const closeAuthModal = () => {
    setAuthModal(null)
    setPassword('')
    setIsSubmitting(false)
  }

  const handleAdminClick = () => {
    setAuthModal(isLoggedIn ? 'logout' : 'login')
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    const nextPassword = password.trim()

    if (!nextPassword) {
      toast.info('비밀번호를 입력해 주세요.')
      return
    }

    setIsSubmitting(true)
    try {
      const res = await login01(nextPassword)
      if (res && res.length > 0 && res[0].success) {
        localStorage.setItem('blog_token', res[0].token)
        setIsLoggedIn(true)
        toast.success('관리자로 로그인되었습니다.')
        closeAuthModal()
        setTimeout(() => window.location.reload(), 400)
      } else {
        toast.error('비밀번호가 일치하지 않습니다.')
        setIsSubmitting(false)
      }
    } catch (error) {
      toast.error('로그인 중 오류가 발생했습니다.')
      setIsSubmitting(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('blog_token')
    localStorage.removeItem('isLoggedIn')
    setIsLoggedIn(false)
    toast.success('로그아웃되었습니다.')
    closeAuthModal()
    setTimeout(() => window.location.reload(), 400)
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-950 p-8 flex flex-col transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:h-screen lg:w-60 lg:border-r lg:border-gray-100 lg:dark:border-gray-900
      `}>
        {/* Mobile Close Button */}
        <button onClick={onClose} className="lg:hidden absolute top-6 right-6 text-gray-400" aria-label="메뉴 닫기">
          <FontAwesomeIcon icon={faTimes} className="w-5 h-5" />
        </button>

        <div className="mb-14">
          <Link href="/" onClick={onClose} className="inline-flex flex-col group">
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-600 to-indigo-500 dark:from-blue-400 dark:to-cyan-400 tracking-tighter leading-none group-hover:from-blue-500 group-hover:to-indigo-400 transition-all">
              LJC.LOG
            </span>
          </Link>
        </div>

        <nav className="flex-1 space-y-12 overflow-y-auto">
          <section>
            <h3 className="text-[10px] font-black text-gray-300 dark:text-gray-600 uppercase tracking-[0.3em] mb-6">Menu</h3>
            <ul className="space-y-1">
              <li>
                <Link href="/" onClick={onClose} className="group flex items-center px-3 py-2 text-xs font-bold text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all">
                  <FontAwesomeIcon icon={faHome} className="w-3.5 h-3.5 mr-3 opacity-70 group-hover:opacity-100" />
                  홈
                </Link>
              </li>
              {isLoggedIn && (
                <li>
                  <Link href="/admin/AiPost" onClick={onClose} className="group flex items-center px-3 py-2 text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 rounded-lg transition-all">
                    <FontAwesomeIcon icon={faRobot} className="w-3.5 h-3.5 mr-3 opacity-100" />
                    AI 글쓰기
                  </Link>
                </li>
              )}
            </ul>
          </section>

          <section>
            <h3 className="text-[10px] font-black text-gray-300 dark:text-gray-600 uppercase tracking-[0.3em] mb-6">Library</h3>
            <ul className="space-y-1">
              {categories.map((cat) => (
                <li key={cat.board_type}>
                  <Link 
                    href={`/board/BoardList?board_type=${cat.board_type}`}
                    onClick={onClose}
                    className="group flex items-center px-3 py-2 text-xs font-bold text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all"
                  >
                    <FontAwesomeIcon icon={faFolder} className="w-3 h-3 mr-3.5 opacity-40 group-hover:opacity-100 group-hover:text-blue-500" />
                    {cat.board_nm}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </nav>

        <div className="mt-auto pt-8 space-y-4">
          <button 
            onClick={handleAdminClick}
            className="flex items-center gap-2 text-[9px] font-bold text-gray-300 hover:text-blue-500 transition-colors uppercase tracking-widest border-none outline-none ring-0 focus:outline-none focus:ring-0"
          >
            <FontAwesomeIcon icon={isLoggedIn ? faUnlock : faLock} className="w-2.5 h-2.5 border-none outline-none ring-0" />
            {isLoggedIn ? 'Admin Logout' : 'Admin Login'}
          </button>

          <div className="min-h-[150px] bg-gray-50 dark:bg-gray-900/50 rounded-xl flex items-center justify-center overflow-hidden">
            <ins className="adsbygoogle"
                 style={{ display: 'block' }}
                 data-ad-client="ca-pub-4150138337602380"
                 data-ad-slot="sidebar_ad_slot"
                 data-ad-format="auto"
                 data-full-width-responsive="true"></ins>
          </div>
        </div>
      </aside>

      {authModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-900">
            {authModal === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <h2 className="text-lg font-black text-gray-900 dark:text-white">관리자 로그인</h2>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">관리자 비밀번호를 입력해 주세요.</p>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-gray-800 dark:bg-gray-950 dark:text-white dark:focus:ring-blue-950"
                  autoFocus
                />
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={closeAuthModal} className="rounded-xl px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
                    취소
                  </button>
                  <button type="submit" disabled={isSubmitting} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-50">
                    {isSubmitting ? '확인 중...' : '로그인'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-5">
                <div>
                  <h2 className="text-lg font-black text-gray-900 dark:text-white">로그아웃</h2>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">관리자 세션을 종료하시겠습니까?</p>
                </div>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={closeAuthModal} className="rounded-xl px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
                    취소
                  </button>
                  <button type="button" onClick={handleLogout} className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700">
                    로그아웃
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
