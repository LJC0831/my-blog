import Head from 'next/head'
import { useState, useEffect, Fragment } from 'react'
import 'react-quill/dist/quill.snow.css'
import dynamic from 'next/dynamic'
import { Search01, save01, upload01, fileStatUpdate } from './api/Intro_api'
import Layout from '../components/Layout'

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

function addLineBreaks(text) {
  if (!text) return ''
  return text.split('\n').map((line, index) => (
    <Fragment key={index}>
      {line}
      <br />
    </Fragment>
  ))
}

export default function Home() {
  const [isEditing, setIsEditing] = useState(false)
  const [introText, setIntroText] = useState('')
  const [isLoginYn, setIsLogin] = useState(false)
  const [subject, setSubject] = useState('')

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      ['blockquote'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ color: [] }, { background: [] }],
      [{ align: [] }],
    ],
  }

  const handleEditButtonClick = async () => {
    setIsEditing(!isEditing)
    if (isEditing) {
      await fileStatUpdate()
      const html = await upload01(introText, 'intro', '')
      save01(subject, html)
    }
  }

  useEffect(() => {
    const loginYn = localStorage.getItem(process.env.NEXT_PUBLIC_IS_LOGGED_IN)
    setIsLogin(loginYn === 'true')
    Search01().then((data) => {
      if (data && data[0]) {
        setSubject(data[0].subject)
        setIntroText(data[0].content)
      }
    }).catch(console.error)
  }, [])

  return (
    <Layout>
      <Head>
        <title>LJC Developer Blog</title>
        <meta name="description" content="Next.js로 제작한 티스토리형 개인 블로그입니다." />
      </Head>

      <section className="py-4">
        <header className="mb-10 border-b border-gray-100 dark:border-gray-800 pb-6">
          <span className="text-blue-500 font-bold text-[10px] mb-2 block uppercase tracking-[0.2em]">Featured Intro</span>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-4 leading-tight tracking-tight">
            {addLineBreaks(subject)}
          </h1>
          <div className="flex items-center gap-3 text-gray-400 text-[11px] font-bold uppercase tracking-wider">
            <span>By LJC</span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span>Oct 01, 2023</span>
          </div>
        </header>

        <div className="prose dark:prose-invert">
          {isEditing ? (
            <div className="mb-4">
              <input 
                type="text" 
                value={subject} 
                onChange={(e) => setSubject(e.target.value)}
                className="w-full p-2 mb-4 border rounded bg-white dark:bg-gray-800 dark:text-white"
                placeholder="제목을 입력하세요"
              />
              <ReactQuill 
                value={introText} 
                onChange={setIntroText} 
                modules={modules} 
                theme="snow"
              />
            </div>
          ) : (
            <div 
              className="text-lg leading-relaxed text-gray-700 dark:text-gray-300"
              dangerouslySetInnerHTML={{ __html: introText }} 
            />
          )}
        </div>

        {isLoginYn && (
          <button 
            onClick={handleEditButtonClick}
            className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-lg"
          >
            {isEditing ? '저장하기' : '인트로 편집'}
          </button>
        )}
      </section>
    </Layout>
  )
}
