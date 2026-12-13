import Head from 'next/head'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import Image from 'next/image'
import { Search01 } from '../api/BoardList_api'
import Layout from '../../components/Layout'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEye, faPen, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'

const CATEGORY_LABELS = {
  frontend: '프론트엔드',
  backend: '백엔드',
  error: '에러조치',
  algorithm: '알고리즘공부',
  etc: '기타개발',
  personal: '개인일상',
  tech: 'AI 개발노트',
}

function BoardList({ initialPosts, board_type }) {
  const router = useRouter()
  const [posts, setPosts] = useState(initialPosts || [])
  const [loading, setLoading] = useState(false)
  const [isLoginYn, setIsLogin] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 8

  useEffect(() => {
    const token = localStorage.getItem('blog_token')
    setIsLogin(!!token)
  }, [])

  useEffect(() => {
    let isActive = true
    const currentBoardType = router.query.board_type || board_type || ''

    if (currentBoardType === board_type && initialPosts?.length > 0) {
      setPosts(initialPosts)
      setLoading(false)
    } else {
      setLoading(true)
    }
    setCurrentPage(1)

    const syncFreshData = async () => {
      try {
        const data = await Search01(currentBoardType)
        if (isActive && Array.isArray(data)) {
          setPosts(data)
        }
      } catch (error) {
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    syncFreshData()

    return () => {
      isActive = false
    }
  }, [router.query.board_type, board_type, initialPosts])

  const currentType = router.query.board_type || board_type || ''
  const categoryTitle =
    posts?.[0]?.board_nm || CATEGORY_LABELS[currentType] || currentType || '전체 글'

  const indexOfLastPost = currentPage * postsPerPage
  const currentPosts = posts.slice(indexOfLastPost - postsPerPage, indexOfLastPost)
  const totalPages = Math.ceil(posts.length / postsPerPage)

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <Layout>
      <Head>
        <title>{categoryTitle} - LJC.LOG</title>
      </Head>

      <div className="space-y-6">
        {/* Header */}
        <header className="flex flex-col gap-4 border-b border-gray-100 pb-7 sm:flex-row sm:items-end sm:justify-between dark:border-gray-800">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                Category
              </span>
              <span className="h-1 w-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
              <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">
                총 {posts.length}개의 글
              </span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-gray-900 sm:text-3xl dark:text-white">
              {categoryTitle}
            </h1>
          </div>

          {isLoginYn && (
            <Link
              href={`/board/BoardWrite?id=${currentType}`}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-blue-700 active:scale-95 sm:self-auto"
            >
              <FontAwesomeIcon icon={faPen} className="h-3 w-3" />
              새 글 작성
            </Link>
          )}
        </header>

        {/* Post List */}
        {loading ? (
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center">
                <div className="flex-1 space-y-3">
                  <div className="h-4 w-32 animate-pulse rounded bg-gray-100 dark:bg-gray-800"></div>
                  <div className="h-6 w-4/5 animate-pulse rounded bg-gray-100 dark:bg-gray-800"></div>
                  <div className="h-4 w-full animate-pulse rounded bg-gray-100 dark:bg-gray-800"></div>
                </div>
                <div className="h-28 w-full flex-shrink-0 animate-pulse rounded-xl bg-gray-100 sm:w-44 dark:bg-gray-800"></div>
              </div>
            ))}
          </div>
        ) : currentPosts.length > 0 ? (
          <div className="divide-y divide-gray-100 dark:divide-gray-800/80">
            {currentPosts.map((post, idx) => (
              <article key={post.id} className="py-2 first:pt-0">
                <Link
                  href={`/posts/${post.id}`}
                  className="group -mx-3 flex flex-col-reverse gap-5 rounded-2xl px-3 py-5 transition-colors hover:bg-gray-50/80 sm:flex-row sm:items-center sm:gap-7 dark:hover:bg-gray-800/35"
                >
                  {/* Text Column */}
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-gray-400 dark:text-gray-500">
                      <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                        {post.board_nm || categoryTitle}
                      </span>
                      <span className="font-medium">{post.ins_ymdhms}</span>
                      <span className="h-1 w-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        <FontAwesomeIcon icon={faEye} className="h-3 w-3 opacity-70" />
                        {post.views_count || 0}
                      </span>
                    </div>

                    <h2 className="break-keep text-[18px] font-extrabold leading-[1.45] tracking-[-0.02em] text-gray-900 transition-colors group-hover:text-blue-600 sm:text-[19px] dark:text-gray-100 dark:group-hover:text-blue-400">
                      {post.title}
                    </h2>

                    {post.privew_content && (
                      <p className="line-clamp-2 break-keep text-[14.5px] leading-[1.7] tracking-[-0.015em] text-gray-500 dark:text-gray-400">
                        {post.privew_content}
                      </p>
                    )}
                  </div>

                  {/* Thumbnail Column (썸네일이 있는 글에만 표시) */}
                  {post.thumbnail_url && (
                    <div className="relative aspect-[16/10] w-full flex-shrink-0 overflow-hidden rounded-xl bg-gray-100 ring-1 ring-gray-200/70 sm:w-44 md:w-48 dark:bg-gray-800 dark:ring-gray-800">
                      <Image
                        src={post.thumbnail_url}
                        alt={post.title || 'post thumbnail'}
                        fill
                        sizes="(max-width: 640px) 100vw, 192px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        priority={idx < 2}
                      />
                    </div>
                  )}
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 py-24 text-center dark:border-gray-800">
            <p className="text-base font-bold text-gray-400 dark:text-gray-500">
              아직 등록된 글이 없습니다.
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="페이지 이동"
            className="flex items-center justify-center gap-1.5 border-t border-gray-100 pt-8 dark:border-gray-800"
          >
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="이전 페이지"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-500 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              <FontAwesomeIcon icon={faChevronLeft} className="h-3.5 w-3.5" />
            </button>

            {[...Array(totalPages).keys()].map((n) => {
              const pageNum = n + 1
              const isActive = currentPage === pageNum
              return (
                <button
                  type="button"
                  key={pageNum}
                  onClick={() => goToPage(pageNum)}
                  className={`flex h-9 min-w-[2.25rem] items-center justify-center rounded-xl px-2 text-xs font-bold transition-colors ${
                    isActive
                      ? 'bg-gray-900 text-white dark:bg-blue-600 dark:text-white'
                      : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'
                  }`}
                >
                  {pageNum}
                </button>
              )
            })}

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="다음 페이지"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-gray-500 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              <FontAwesomeIcon icon={faChevronRight} className="h-3.5 w-3.5" />
            </button>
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
    'public, s-maxage=300, stale-while-revalidate=600'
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
        board_type: board_type || '',
      },
    }
  } catch (error) {
    return {
      props: {
        initialPosts: [],
        board_type: board_type || '',
      },
    }
  }
}

export default BoardList
