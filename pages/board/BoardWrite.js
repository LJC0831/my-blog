import { useState, useEffect, Fragment } from 'react'
import Head from 'next/head'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import Image from 'next/image' // Image 추가
import { useRouter } from 'next/router'
import 'react-quill/dist/quill.snow.css'
import { 
  save01, Search01, Search02, Search03, Search04, 
  update01, upload01, fileStatUpdate, save02, ThumbnailUpload 
} from '../api/BoardWrite_api'
import Layout from '../../components/Layout'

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

function addLineIndex(text) {
  if (!text) return ''
  return text.replace(/&lt;index([1-8])&gt;/g, (_, index) => `<span id="textContent${index}">`)
             .replace(/&lt;\/index[1-8]&gt;/g, '</span>')
}

function BoardWrite({ initialData, relatedPosts, initialComments, id, isLoginInit }) {
  const router = useRouter()
  const [title, setSubject] = useState(initialData?.title || '')
  const [privew, setPrivew] = useState(initialData?.privew_content || '')
  const [ins_ymdhms, setDate] = useState(initialData?.ins_ymdhms || '')
  const [isLoginYn, setIsLogin] = useState(isLoginInit)
  const [introText, setIntroText] = useState(initialData?.content || '')
  const [commentName, setcommentName] = useState('')
  const [commentText, setcommentText] = useState('')
  const [commentData, setCommentData] = useState(initialComments || [])
  const [relationData] = useState(relatedPosts || [])
  const [isEditing, setIsEditing] = useState(isNaN(id)) // 숫자가 아니면(새 글) 편집 모드 시작
  const [isLoading, setIsLoading] = useState(false)

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      ['blockquote'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ color: [] }, { background: [] }],
      [{ align: [] }],
      ['link', 'image'],
    ],
  }

  const handleEditButtonClick = async () => {
    setIsLoading(true)
    if (isEditing) {
      if (!isNaN(id)) {
        await fileStatUpdate(id)
        const html = await upload01(addLineIndex(introText), '', id)
        await update01(title, html.replace(/'/g, "\\'"), privew, id)
      } else {
        const html = await upload01(addLineIndex(introText), id, '')
        const result = await save01(title, html?.replace(/'/g, "\\'") || '', privew, id)
        if (result) router.push(`/board/BoardList?board_type=${id}`)
      }
      setIsEditing(false)
    } else {
      setIsEditing(true)
    }
    setIsLoading(false)
  }

  const handleCommenButtonClick = async () => {
    const name = isLoginYn ? '관리자' : commentName
    const result = await save02(id, commentText, name)
    if (!result) {
      alert('댓글 작성이 제한되었습니다.')
      return
    }
    setcommentText('')
    setcommentName('')
    alert('댓글이 등록되었습니다.')
    const newComments = await Search02(id)
    setCommentData(newComments.map(c => ({
      user: c.ins_user_id,
      content: c.comment,
      date: c.ins_ymdhms
    })))
  }

  useEffect(() => {
    const token = localStorage.getItem('blog_token')
    setIsLogin(!!token)
  }, [])

  return (
    <Layout>
      <Head>
        <title>{title || 'LJC Developer Blog'}</title>
        <meta name="description" content={privew} />
        <meta property="og:title" content={title} />
        <meta property="og:image" content={initialData?.thumbnail_url} />
      </Head>

      <article className="py-4">
        <header className="mb-8 border-b border-gray-100 dark:border-gray-800 pb-6 text-left">
          <span className="text-blue-500 font-bold text-[10px] mb-2 block uppercase tracking-[0.2em]">{ins_ymdhms || 'New Post'}</span>
          {isEditing ? (
            <input 
              type="text"
              value={title}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full text-2xl lg:text-3xl font-black bg-transparent border-b border-gray-200 dark:border-gray-700 focus:outline-none focus:border-blue-500 transition-colors py-2 mb-4 dark:text-white tracking-tight"
              placeholder="제목을 입력하세요"
            />
          ) : (
            <h1 className="text-3xl lg:text-4xl font-black text-gray-900 dark:text-white mb-4 leading-tight tracking-tight">
              {addLineBreaks(title)}
            </h1>
          )}
        </header>

        <div className="prose dark:prose-invert min-h-[400px]">
          {isEditing ? (
            <ReactQuill value={introText} onChange={setIntroText} modules={modules} theme="snow" className="bg-white dark:bg-gray-900" />
          ) : (
            <div 
              className="text-lg leading-relaxed text-gray-800 dark:text-gray-200"
              dangerouslySetInnerHTML={{ __html: introText }} 
            />
          )}
        </div>

        {isLoginYn && (
          <div className="mt-12 flex justify-end">
            <button 
              onClick={handleEditButtonClick}
              disabled={isLoading}
              className="px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all shadow-lg active:scale-95 disabled:opacity-50"
            >
              {isLoading ? '처리 중...' : (isEditing ? '저장하기' : '게시글 편집')}
            </button>
          </div>
        )}

        {!isNaN(id) && (
          <section className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 max-w-2xl">
            <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              Comments <span className="text-blue-600 dark:text-blue-500">{commentData.length}</span>
            </h3>
            
            <div className="space-y-4 mb-10">
              {commentData.map((comment, index) => (
                <div key={index} className="group flex gap-2.5 items-start">
                  <div className="w-6 h-6 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center font-bold text-[9px] text-gray-400 dark:text-gray-500 shrink-0 border border-gray-100 dark:border-gray-700">
                    {comment.user[0]}
                  </div>
                  <div className="flex-1 min-w-0 border-b border-gray-50 dark:border-gray-900 pb-4 group-last:border-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[11px] font-bold text-gray-700 dark:text-gray-300">{comment.user}</span>
                      <span className="text-[9px] text-gray-400 font-medium">{comment.date}</span>
                    </div>
                    <p className="text-[12.5px] text-gray-500 dark:text-gray-400 leading-normal break-words">
                      {comment.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-50/50 dark:bg-gray-800/30 p-3 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
              {!isLoginYn && (
                <div className="mb-1.5 max-w-[100px]">
                  <input 
                    type="text" 
                    placeholder="닉네임" 
                    value={commentName}
                    onChange={(e) => setcommentName(e.target.value)}
                    className="w-full text-[9px] px-2 py-0.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded focus:ring-0 focus:border-blue-400 outline-none dark:text-white transition-colors"
                  />
                </div>
              )}
              <textarea 
                placeholder="댓글을 남겨보세요..." 
                rows="2"
                value={commentText}
                onChange={(e) => setcommentText(e.target.value)}
                className="w-full text-[12px] p-1.5 bg-transparent border-0 focus:ring-0 outline-none dark:text-white resize-none min-h-[50px]"
              />
              <div className="flex justify-end pt-1">
                <button 
                  onClick={handleCommenButtonClick}
                  className="text-[10px] font-black px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-md shadow-blue-100 dark:shadow-none transition-all active:scale-95"
                >
                  등록
                </button>
              </div>
            </div>
          </section>
        )}
      </article>

      {relationData.length > 0 && (
        <section className="mt-20 border-t pt-10">
          <h3 className="text-xl font-bold mb-8">Related Posts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relationData.slice(0, 4).map((post) => (
              <Link key={post.id} href={`/board/BoardWrite?id=${post.id}&content=${post.title.replace(/\s+/g, '-')}`}>
                <div className="group flex gap-4 items-center p-4 border border-transparent hover:border-blue-500 dark:hover:border-blue-400 rounded-2xl transition-all">
                  <div className="relative w-20 h-20 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden">
                    {post.thumbnail_url && <Image src={post.thumbnail_url} fill sizes="80px" className="object-cover" alt="" />}
                  </div>
                  <div>
                    <h4 className="font-bold group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors line-clamp-1">{post.title}</h4>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">{post.ins_ymdhms}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </Layout>
  )
}

export async function getServerSideProps(context) {
  const { id } = context.query
  if (isNaN(id)) return { props: { id, initialData: null, relatedPosts: [], initialComments: [], isLoginInit: false } }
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
          user: c.ins_user_id,
          content: c.comment,
          date: c.ins_ymdhms
        })) || [],
        isLoginInit: false
      } 
    }
  } catch (error) {
    return { props: { id, initialData: null, relatedPosts: [], initialComments: [] } }
  }
}

export default BoardWrite
