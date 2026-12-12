import Head from 'next/head'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import Image from 'next/image'
import { Search01 } from '../api/BoardList_api'
import Layout from '../../components/Layout'

function BoardList({ initialPosts, board_type }) {
  const router = useRouter()
  // 라우팅 변경(board_type 변경)을 감지하여 상태 업데이트
  const [posts, setPosts] = useState(initialPosts || [])
  const [loading, setLoading] = useState(false)
  const [isLoginYn, setIsLogin] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 6

  // 1. 로그인 상태 체크 (토큰 존재 여부로 변경)
  useEffect(() => {
    const token = localStorage.getItem('blog_token')
    setIsLogin(!!token)
  }, [])

  // 2. URL 쿼리 파라미터가 변경될 때마다 데이터 동기화 (가장 중요)
  useEffect(() => {
    const syncData = async () => {
      const currentBoardType = router.query.board_type || ''
      
      // 만약 SSR로 받은 board_type과 현재 URL의 board_type이 같다면 API 호출 생략 (속도 유지)
      if (currentBoardType === board_type && initialPosts?.length > 0) {
        setPosts(initialPosts)
        setLoading(false)
        return
      }

      // 라우팅 이동으로 board_type이 달라진 경우 클라이언트에서 새로 조회
      setLoading(true)
      try {
        const data = await Search01(currentBoardType)
        setPosts(data || [])
        setCurrentPage(1) // 페이지 번호 초기화
      } catch (error) {
      } finally {
        setLoading(false)
      }
    }

    syncData()
  }, [router.query.board_type, board_type, initialPosts])

  const indexOfLastPost = currentPage * postsPerPage
  const currentPosts = posts.slice(indexOfLastPost - postsPerPage, indexOfLastPost)
  const totalPages = Math.ceil(posts.length / postsPerPage)

  return (
    <Layout>
      <Head>
        <title>{router.query.board_type || 'POSTS'} - LJC Blog</title>
      </Head>

      <div className="space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-100 dark:border-gray-800 pb-10">
          <div>
            <span className="text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-[0.2em] mb-2 block">Archive</span>
            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tighter">
              {router.query.board_type || 'Selected Works'}
            </h2>
          </div>
          {isLoginYn && (
            <Link href={`/board/BoardWrite?id=${router.query.board_type}`}>
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-2xl transition-all shadow-lg shadow-blue-200 dark:shadow-none active:scale-95">
                새 글 작성하기
              </button>
            </Link>
          )}
        </header>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="animate-pulse bg-gray-100 dark:bg-gray-800 rounded-2xl h-80"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {currentPosts.length > 0 ? (
              currentPosts.map((post, idx) => (
                <article key={post.id} className="group cursor-pointer">
                  <Link href={`/posts/${post.id}`}>
                    <div className="relative aspect-[16/11] mb-5 overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800 shadow-sm ring-1 ring-gray-100 dark:ring-gray-800 border-none">
                      {post.thumbnail_url ? (
                        <Image 
                          src={post.thumbnail_url} 
                          alt={post.title || 'post thumbnail'} 
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          priority={idx < 2}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 text-gray-300 dark:text-gray-600 font-black text-2xl uppercase tracking-tighter">
                          No Image
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                        <span className="text-white font-bold text-sm tracking-widest uppercase border-none">Read Article →</span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
                        <span className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest py-1 px-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg border-none">
                          {post.board_nm || 'Insight'}
                        </span>
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">{post.ins_ymdhms}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
                        <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Views {post.views_count || 0}</span>
                      </div>
                      <h3 className="text-xl lg:text-2xl font-black text-gray-900 dark:text-white mb-3 leading-[1.25] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors tracking-tight border-none">
                        {post.title}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed text-sm font-medium border-none">
                        {post.privew_content}
                      </p>
                    </div>
                  </Link>
                </article>
              ))
            ) : (
              <div className="col-span-full text-center py-32 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-[3rem]">
                <p className="text-gray-400 font-bold text-lg border-none">아직 등록된 포스트가 없습니다.</p>
              </div>
            )}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="flex justify-center pt-12 gap-2 border-none">
            {[...Array(totalPages).keys()].map((n) => (
              <button
                key={n + 1}
                onClick={() => {
                  setCurrentPage(n + 1)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className={`w-11 h-11 rounded-xl flex items-center justify-center font-black transition-all ${
                  currentPage === n + 1 
                    ? 'bg-gray-900 dark:bg-blue-600 !text-white shadow-2xl scale-110' 
                    : 'bg-white dark:bg-gray-900 text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-100 dark:border-gray-800'
                } border-none`}
              >
                {n + 1}
              </button>
            ))}
          </nav>
        )}
      </div>
    </Layout>
  )
}

export async function getServerSideProps(context) {
  const { board_type } = context.query
  context.res.setHeader(
    'Cache-Control',
    'public, s-maxage=300, stale-while-revalidate=3600'
  )

  try {
    const data = await Search01(board_type || '')
    const initialPosts = Array.isArray(data)
      ? data.map((post) => ({
          id: post.id ?? null,
          title: post.title ?? '',
          board_nm: post.board_nm ?? null,
          privew_content: post.privew_content ?? '',
          ins_ymdhms: post.ins_ymdhms ?? '',
          views_count: post.views_count ?? 0,
          thumbnail_url: post.thumbnail_url ?? null,
        }))
      : []

    return {
      props: {
        initialPosts,
        board_type: board_type || ''
      }
    }
  } catch (error) {
    return {
      props: {
        initialPosts: [],
        board_type: board_type || ''
      }
    }
  }
}

export default BoardList
