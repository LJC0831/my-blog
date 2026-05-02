import { useState, useEffect, Fragment, useRef, useMemo } from 'react'
import Head from 'next/head'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import { toast } from 'react-toastify'
import { 
  save01, Search01, Search02, Search03, 
  update01, save02, ThumbnailUpload 
} from '../api/BoardWrite_api'
import Layout from '../../components/Layout'
import api from '../api/api'
import 'react-quill/dist/quill.snow.css'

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

function BoardWrite({ initialData, relatedPosts, initialComments, id }) {
  const router = useRouter()
  const quillRef = useRef(null)
  const thumbnailInputRef = useRef(null)
  
  const [title, setSubject] = useState(initialData?.title || '')
  const [privew, setPrivew] = useState(initialData?.privew_content || '')
  const [ins_ymdhms, setDate] = useState(initialData?.ins_ymdhms || '')
  const [isLoginYn, setIsLogin] = useState(false)
  const [introText, setIntroText] = useState(initialData?.content || '')
  const [commentName, setcommentName] = useState('')
  const [commentText, setcommentText] = useState('')
  const [commentData, setCommentData] = useState(initialComments || [])
  const [isEditing, setIsEditing] = useState(isNaN(id))
  const [isLoading, setIsLoading] = useState(false)

  // 썸네일 관련 상태
  const [thumbnailFile, setThumbnailFile] = useState(null)
  const [thumbnailPreview, setThumbnailPreview] = useState(initialData?.thumbnail_url || '')

  useEffect(() => {
    const token = localStorage.getItem('blog_token')
    setIsLogin(!!token)
  }, [])

  // 썸네일 파일 선택 핸들러
  const handleThumbnailChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setThumbnailFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setThumbnailPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  // 이미지 즉시 업로드 핸들러 (에디터 본문용)
  const imageHandler = () => {
    const input = document.createElement('input')
    input.setAttribute('type', 'file')
    input.setAttribute('accept', 'image/*')
    input.click()

    input.onchange = async () => {
      const file = input.files[0]
      const formData = new FormData()
      formData.append('image', file)

      const token = localStorage.getItem('blog_token')
      try {
        const res = await fetch(`${api}/api/blog/editor/uploadImage`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: formData
        })
        const result = await res.json()
        if (result.success) {
          const quill = quillRef.current.getEditor()
          const range = quill.getSelection()
          quill.insertEmbed(range.index, 'image', result.file.url)
        }
      } catch (error) {
        toast.error('이미지 업로드에 실패했습니다.')
      }
    }
  }

  // Quill 설정 (useMemo를 써야 핸들러가 정상 작동함)
  const modules = useMemo(() => ({
    toolbar: {
      container: [
        [{ header: [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['link', 'image', 'code-block'],
        ['clean']
      ],
      handlers: { image: imageHandler }
    }
  }), [])

  const handleEditButtonClick = async () => {
    setIsLoading(true)
    if (isEditing) {
      try {
        let currentId = id
        if (!isNaN(id)) {
            // 게시글 수정 (Update)
            await update01(title, introText.replace(/'/g, "\\'"), privew, id)
            currentId = id
        } else {
            // 게시글 신규 저장 (Insert)
            const resultId = await save01(title, introText?.replace(/'/g, "\\'") || '', privew, id)
            if (resultId) {
                currentId = resultId
            } else {
                throw new Error('Save failed')
            }
        }

        // 썸네일 파일이 있으면 업로드
        if (thumbnailFile && currentId) {
          const formData = new FormData()
          formData.append('file', thumbnailFile)
          formData.append('fileName', encodeURIComponent(thumbnailFile.name))
          formData.append('id', currentId)
          await ThumbnailUpload(formData)
        }

        toast.success('저장되었습니다.')
        if (isNaN(id)) {
          router.push(`/board/BoardList?board_type=${id}`)
        } else {
          router.push(`/posts/${id}`)
        }
        setIsEditing(false)
      } catch (error) {
        toast.error('저장 중 오류가 발생했습니다.')
      }
    } else {
      setIsEditing(true)
    }
    setIsLoading(false)
  }

  return (
    <Layout>
      <Head>
        <title>{title || '새 글 작성 - LJC.LOG'}</title>
      </Head>

      <div className="max-w-4xl mx-auto py-10 px-4">
        <header className="mb-10 border-b border-gray-100 dark:border-gray-800 pb-8 relative">
          <span className="text-blue-500 font-bold text-[10px] mb-3 block uppercase tracking-[0.3em]">
            {ins_ymdhms || 'Writing Mode'}
          </span>
          {isEditing ? (
            <input 
              type="text"
              value={title}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full text-3xl lg:text-4xl font-black bg-transparent border-none focus:ring-0 placeholder-gray-200 dark:placeholder-gray-700 dark:text-white tracking-tighter p-0"
              placeholder="제목을 입력하세요"
            />
          ) : (
            <h1 className="text-3xl lg:text-4xl font-black text-gray-900 dark:text-white leading-tight tracking-tighter">
              {addLineBreaks(title)}
            </h1>
          )}

          {isLoginYn && (
            <div className="absolute top-0 right-0">
              <button 
                onClick={handleEditButtonClick}
                disabled={isLoading}
                className={`px-5 py-2 rounded-2xl font-black text-[11px] transition-all active:scale-95 ${
                  isEditing 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                }`}
              >
                {isLoading ? '처리 중...' : (isEditing ? '✓ 저장하기' : 'Edit Post')}
              </button>
            </div>
          )}
        </header>

        <main className="min-h-[500px]">
          {isEditing ? (
            <div className="space-y-6">
                {/* 썸네일 업로드 섹션 */}
                <div className="thumbnail-upload-wrapper mb-8">
                    <div 
                        onClick={() => thumbnailInputRef.current?.click()}
                        className="group relative w-full h-[300px] rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center cursor-pointer overflow-hidden hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-all duration-300"
                    >
                        {thumbnailPreview ? (
                            <>
                                <img src={thumbnailPreview} alt="Thumbnail Preview" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/30 text-white font-bold text-sm">
                                        썸네일 이미지 변경하기
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="text-center space-y-3">
                                <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                                    <span className="text-3xl">🖼️</span>
                                </div>
                                <p className="text-sm font-bold text-gray-500 dark:text-gray-400">대표 썸네일 이미지를 업로드하세요</p>
                                <p className="text-xs text-gray-400">권장 사이즈: 1200 x 630 (1.91:1)</p>
                            </div>
                        )}
                    </div>
                    <input 
                        type="file" 
                        ref={thumbnailInputRef} 
                        onChange={handleThumbnailChange} 
                        className="hidden" 
                        accept="image/*" 
                    />
                </div>

                <div className="quill-wrapper bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm">
                    <ReactQuill 
                        ref={quillRef}
                        value={introText} 
                        onChange={setIntroText} 
                        modules={modules} 
                        theme="snow" 
                        placeholder="내용을 입력하세요..."
                    />
                </div>
            </div>
          ) : (
            <div 
              className="prose dark:prose-invert max-w-none text-lg leading-relaxed text-gray-800 dark:text-gray-200"
              dangerouslySetInnerHTML={{ __html: introText }} 
            />
          )}
        </main>

        <style jsx global>{`
          .quill-wrapper .ql-toolbar { border: none; border-bottom: 1px solid #f3f4f6; padding: 12px; }
          .quill-wrapper .ql-container { border: none; font-size: 1.1rem; min-h: 400px; }
          .dark .quill-wrapper .ql-toolbar { border-bottom-color: #1f2937; background: #111827; }
          .dark .quill-wrapper .ql-stroke { stroke: #9ca3af; }
          .dark .quill-wrapper .ql-picker { color: #9ca3af; }
        `}</style>
      </div>
    </Layout>
  )
}

export async function getServerSideProps(context) {
  const { id } = context.query
  if (isNaN(id)) return { props: { id, initialData: null, relatedPosts: [], initialComments: [] } }
  try {
    const [postRes, relatedRes, commentRes] = await Promise.all([
      Search01(id, 'Admin'),
      Search03(id),
      Search02(id)
    ]);
    return { 
      props: { 
        id,
        initialData: postRes?.[0] || null,
        relatedPosts: relatedRes || [],
        initialComments: commentRes?.map(c => ({
          user: c.ins_user_id, content: c.comment, date: c.ins_ymdhms
        })) || []
      } 
    }
  } catch (error) {
    return { props: { id, initialData: null, relatedPosts: [], initialComments: [] } }
  }
}

export default BoardWrite
