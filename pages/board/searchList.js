import Head from 'next/head'
import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search02 } from '../api/BoardList_api'
import Layout from '../../components/Layout'

export default function SearchList() {
  const router = useRouter()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 8
  const keyword = typeof router.query.keyword === 'string' ? router.query.keyword : ''

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setCurrentPage(1)

      try {
        if (!keyword) {
          setPosts([])
          return
        }

        const data = await Search02(keyword)
        setPosts(data || [])
      } catch (error) {
        setPosts([])
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [keyword])

  const indexOfLastPost = currentPage * postsPerPage
  const currentPosts = posts.slice(indexOfLastPost - postsPerPage, indexOfLastPost)
  const totalPages = Math.ceil(posts.length / postsPerPage)

  return (
    <Layout>
      <Head>
        <title>검색 결과 - LJC Blog</title>
      </Head>

      <div className="py-4">
        <div className="mb-10 border-b border-gray-100 dark:border-gray-800 pb-6">
          <span className="text-gray-400 font-bold text-[10px] mb-2 block uppercase tracking-widest">Search Results</span>
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            {keyword ? `"${keyword}"` : '검색어를 입력해 주세요'}
          </h2>
          {!loading && keyword && (
            <p className="mt-3 text-sm font-medium text-gray-500 dark:text-gray-400">
              총 {posts.length}개의 게시글을 찾았습니다.
            </p>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : currentPosts.length > 0 ? (
          <div className="space-y-12">
            {currentPosts.map((post) => (
              <article key={post.id} className="group flex flex-col-reverse md:flex-row gap-6 items-start pb-12 border-b border-gray-50 dark:border-gray-900 last:border-0">
                <div className="flex-1">
                  <Link href={`/posts/${post.id}`}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs text-blue-500 font-bold uppercase tracking-wider block">{post.ins_ymdhms}</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
                      <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">Views {post.views_count || 0}</span>
                    </div>
                    <h3 className="text-xl font-black text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors leading-snug tracking-tight">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed">
                      {post.privew_content}
                    </p>
                  </Link>
                </div>
                {post.thumbnail_url && (
                  <div className="relative w-full md:w-40 h-28 flex-shrink-0 overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800 shadow-sm border-none">
                    <Link href={`/posts/${post.id}`}>
                      <Image 
                        src={post.thumbnail_url} 
                        alt={post.title || 'search result'} 
                        fill
                        sizes="(max-width: 768px) 100vw, 160px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 dark:border-gray-800 px-6 py-16 text-center">
            <p className="text-lg font-black text-gray-700 dark:text-gray-200">
              검색 결과가 없습니다.
            </p>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              단어를 줄이거나 다른 검색어로 다시 시도해 보세요.
            </p>
          </div>
        )}

        {totalPages > 1 && (
          <nav className="flex justify-center mt-12 gap-2">
            {[...Array(totalPages).keys()].map((n) => (
              <button
                key={n + 1}
                onClick={() => {
                  setCurrentPage(n + 1)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className={`w-10 h-10 border rounded flex items-center justify-center transition-colors ${
                  currentPage === n + 1 
                    ? 'bg-blue-600 !text-white border-blue-600 shadow-lg scale-110' 
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-400'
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
