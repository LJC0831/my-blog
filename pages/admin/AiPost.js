import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { toast } from 'react-toastify'
import Layout from '../../components/Layout'
import api from '../api/api'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRobot, faPaperPlane, faSpinner, faSave } from '@fortawesome/free-solid-svg-icons'
// 에디터 라이브러리 (기존 프로젝트에서 사용 중인 react-quill 가정)
import dynamic from 'next/dynamic'
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })
import 'react-quill/dist/quill.snow.css'

export default function AiPost() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatedPost, setGeneratedPost] = useState({ title: '', content: '' })
  const [showSaveConfirm, setShowSaveConfirm] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('blog_token')
    if (!token) {
      toast.error('관리자 권한이 필요합니다.')
      router.push('/')
    } else {
      setIsLoggedIn(true)
    }
  }, [])

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.info('주제를 입력해 주세요.')
      return
    }
    
    setLoading(true)
    try {
      const token = localStorage.getItem('blog_token')
      const res = await fetch(`${api}/api/blog/generateAiPostByTopic`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ topic })
      })

      if (res.ok) {
        const data = await res.json()
        setGeneratedPost(data)
      } else {
        toast.error('AI 생성 중 오류가 발생했습니다.')
      }
    } catch (error) {
      console.error(error)
      toast.error('서버와 통신 중 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!generatedPost.title || !generatedPost.content) {
      toast.info('생성된 내용이 없습니다.')
      return
    }

    setShowSaveConfirm(true)
  }

  const publishGeneratedPost = async () => {
    try {
      const token = localStorage.getItem('blog_token')
      const res = await fetch(`${api}/api/blog/BoardInsert`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: generatedPost.title,
          board_type: 'tech', // 기본값으로 tech 설정
          content: generatedPost.content
        })
      })

      if (res.ok) {
        toast.success('성공적으로 게시되었습니다.')
        router.push('/')
      } else {
        toast.error('저장 중 오류가 발생했습니다.')
      }
    } catch (error) {
      toast.error('통신 오류가 발생했습니다.')
    } finally {
      setShowSaveConfirm(false)
    }
  }

  if (!isLoggedIn) return null

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        <div className="flex items-center gap-4 border-b pb-6 dark:border-gray-800">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400">
            <FontAwesomeIcon icon={faRobot} className="text-2xl" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight dark:text-white">AI Smart Writer</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">원하는 주제를 입력하면 AI가 전문적인 블로그 포스트를 작성합니다.</p>
          </div>
        </div>

        {/* Input Section */}
        <div className="bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Topic or Keywords</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="예: 최신 React Server Components의 장점, 2026년 반도체 시장 전망 등"
                className="flex-1 bg-gray-50 dark:bg-gray-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 transition-all dark:text-white"
              />
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 disabled:opacity-50 transition-all"
              >
                {loading ? <FontAwesomeIcon icon={faSpinner} className="animate-spin" /> : <FontAwesomeIcon icon={faPaperPlane} />}
                {loading ? '작성 중...' : 'AI 작성'}
              </button>
            </div>
          </div>
        </div>

        {/* Result Section */}
        {generatedPost.title && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-2xl p-6 shadow-sm space-y-6">
              <input
                type="text"
                value={generatedPost.title}
                onChange={(e) => setGeneratedPost({ ...generatedPost, title: e.target.value })}
                className="w-full text-2xl font-bold bg-transparent border-none p-0 focus:ring-0 dark:text-white"
                placeholder="제목을 확인하세요"
              />
              <div className="dark:text-white">
                <ReactQuill
                  theme="snow"
                  value={generatedPost.content}
                  onChange={(content) => setGeneratedPost({ ...generatedPost, content })}
                  className="min-h-[400px]"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-green-600/20 transition-all"
              >
                <FontAwesomeIcon icon={faSave} />
                블로그에 게시하기
              </button>
            </div>
          </div>
        )}
      </div>

      {showSaveConfirm && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-900">
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-black text-gray-900 dark:text-white">블로그 게시</h2>
                <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  생성된 내용을 블로그에 게시하시겠습니까?
                </p>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowSaveConfirm(false)}
                  className="rounded-xl px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={publishGeneratedPost}
                  className="rounded-xl bg-green-600 px-4 py-2 text-sm font-bold text-white hover:bg-green-700"
                >
                  게시
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}
