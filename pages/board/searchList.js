import Head from 'next/head'
import { useRouter } from 'next/router'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search02 } from '../api/BoardList_api'
import Layout from '../../components/Layout'

export default function SearchList() {
  const router = useRouter()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 8

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { keyword } = router.query
        if (!keyword) {
          setLoading(false)
          return
        }
        const data = await Search02(keyword)
        if (data && data.length > 0) {
          setPosts(data)
        }
        setLoading(false)
      } catch (error) {
        console.error('데이터를 가져오는 중 오류가 발생했습니다.', error)
        setLoading(false)
      }
    }
    fetchData()
  }, [router.query.keyword])

  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost)
  const totalPages = Math.ceil(posts.length / postsPerPage)

  return (
    <Layout>
      <Head>
        <title>검색 결과 - LJC Blog</title>
      </Head>

      <div className="py-8">
        <div className="mb-10 border-b pb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {posts.length > 0 ? `"${router.query.keyword}" 검색 결과` : '검색 결과가 없습니다.'}
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="space-y-12">
            {currentPosts.map((post) => (
              <article key={post.id} className="group flex flex-col-reverse md:flex-row gap-6 items-start pb-12 border-b border-gray-100 dark:border-gray-800 last:border-0">
                <div className="flex-1">
                  <Link href={`/board/BoardWrite?id=${post.id}&content=${post.title.replace(/\s+/g, '-')}`}>
                    <span className="text-sm text-blue-500 font-medium mb-2 block">{post.ins_ymdhms}</span>
                    <h3 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed mb-4">
                      {post.privew_content}
                    </p>
                  </Link>
                </div>
                {post.thumbnail_url && (
                  <div className="w-full md:w-48 h-32 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800">
                    <Link href={`/board/BoardWrite?id=${post.id}&content=${post.title.replace(/\s+/g, '-')}`}>
                      <img 
                        src={post.thumbnail_url} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="flex justify-center mt-12 gap-2">
            {[...Array(totalPages).keys()].map((n) => (
              <button
                key={n + 1}
                onClick={() => {
                  setCurrentPage(n + 1)
                  window.scrollTo(0, 0)
                }}
                className={`w-10 h-10 border rounded flex items-center justify-center transition-colors ${
                  currentPage === n + 1 
                    ? 'bg-blue-600 !text-white border-blue-600 shadow-lg scale-110' 
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-400'
                }`}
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
