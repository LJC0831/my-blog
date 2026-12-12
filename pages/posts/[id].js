import { useState, useEffect, Fragment } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { toast } from 'react-toastify'
import { Search01, Search03, delete01 } from '../api/BoardWrite_api'
import Layout from '../../components/Layout'

function addLineBreaks(text) {
  if (!text) return ''
  return text.split('\n').map((line, index) => (
    <Fragment key={index}>
      {line}
      <br />
    </Fragment>
  ))
}

function injectAltTags(html, title) {
  if (!html) return ''
  let index = 1
  return html.replace(/<img\s+([^>]*src="[^"]*"[^>]*)>/gi, (match, p1) => {
    if (!/alt=/i.test(p1) || /alt=""/i.test(p1) || /alt="undefined"/i.test(p1)) {
      const altText = `${title} - 상세 이미지 ${index++}`
      if (/alt=(""|"undefined")/i.test(p1)) {
        return `<img ${p1.replace(/alt=(""|"undefined")/i, `alt="${altText}"`)}>`
      }
      return `<img alt="${altText}" ${p1}>`
    }
    return match
  })
}

export default function PostDetail({ initialData, relatedPosts, initialComments, id }) {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('blog_token')
    setIsLoggedIn(!!token)
  }, [])

  const handleDelete = async () => {
    setIsDeleting(true)
    const success = await delete01(id)

    if (success) {
      toast.success('게시글이 삭제되었습니다.')
      router.push(`/board/BoardList?board_type=${initialData.board_type}`)
    } else {
      toast.error('삭제 중 오류가 발생했습니다.')
      setIsDeleting(false)
    }
  }

  if (!initialData) return <Layout><div>Post not found</div></Layout>

  const title = initialData.title || ''
  const description = initialData.privew_content || ''
  const date = initialData.ins_ymdhms || ''
  const content = injectAltTags(initialData.content || '', title)
  const thumbnail = initialData.thumbnail_url || ''

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": title,
    "description": description,
    "image": thumbnail || "https://www.develop-blog.pe.kr/favicon.ico",
    "datePublished": date,
    "author": {
      "@type": "Person",
      "name": initialData.ins_user_nm || "이재춘"
    },
    "publisher": {
      "@type": "Organization",
      "name": "LJC Developer Blog",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.develop-blog.pe.kr/favicon.ico"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.develop-blog.pe.kr/posts/${id}`
    }
  }

  return (
    <Layout>
      <Head>
        <title>{title} - LJC Blog</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        {thumbnail && <meta property="og:image" content={thumbnail} />}
        <meta property="og:type" content="article" />
        <link rel="canonical" href={`https://www.develop-blog.pe.kr/posts/${id}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <article className="py-4">
        <header className="mb-8 border-b border-gray-100 dark:border-gray-800 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-blue-500 font-bold text-[10px] uppercase tracking-[0.2em]">{date}</span>
            <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
            <span className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.2em]">Views {initialData.views_count || 0}</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-black text-gray-900 dark:text-white mb-4 leading-tight tracking-tight">
            {addLineBreaks(title)}
          </h1>
          
          {isLoggedIn && (
            <div className="mt-5 flex flex-wrap justify-start sm:justify-end gap-2">
              <button 
                onClick={() => setShowDeleteConfirm(true)}
                disabled={isDeleting}
                className="min-h-10 px-4 py-2 bg-red-50 dark:bg-red-900/20 hover:bg-red-600 hover:text-white text-red-600 dark:text-red-400 text-xs font-black rounded-xl transition-all shadow-sm active:scale-95 disabled:opacity-50"
              >
                {isDeleting ? '삭제 중...' : '삭제하기'}
              </button>
              <Link href={`/board/BoardWrite?id=${id}`}>
                <button className="min-h-10 px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-blue-600 hover:text-white text-gray-600 dark:text-gray-400 text-xs font-black rounded-xl transition-all shadow-sm active:scale-95">
                  수정하기
                </button>
              </Link>
            </div>
          )}
        </header>

        <div
          className="blog-content min-h-[400px]"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        {relatedPosts.length > 0 && (
          <section className="mt-20 border-t pt-10">
            <h3 className="text-xl font-bold mb-8">Related Posts</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((post) => (
                <Link key={post.id} href={`/posts/${post.id}`}>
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
      </article>

      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-900">
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-black text-gray-900 dark:text-white">게시글 삭제</h2>
                <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  이 게시글을 삭제하시겠습니까? 삭제된 게시글과 관련 이미지는 복구할 수 없습니다.
                </p>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={isDeleting}
                  className="rounded-xl px-4 py-2 text-sm font-bold text-gray-500 hover:bg-gray-100 disabled:opacity-50 dark:hover:bg-gray-800"
                >
                  취소
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 disabled:opacity-50"
                >
                  {isDeleting ? '삭제 중...' : '삭제'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}

export async function getServerSideProps(context) {
  const { id } = context.params
  context.res.setHeader(
    'Cache-Control',
    'public, s-maxage=3600, stale-while-revalidate=86400'
  )

  try {
    const [postRes, relatedRes] = await Promise.all([
      Search01(id),
      Search03(id)
    ])

    const post = postRes?.[0]
    if (!post) {
      return { notFound: true }
    }

    const initialData = {
      id: post.id ?? id,
      board_type: post.board_type ?? '',
      title: post.title ?? '',
      privew_content: post.privew_content ?? '',
      ins_ymdhms: post.ins_ymdhms ?? '',
      content: post.content ?? '',
      thumbnail_url: post.thumbnail_url ?? null,
      ins_user_nm: post.ins_user_nm ?? null,
      views_count: post.views_count ?? 0,
    }

    const relatedPosts = Array.isArray(relatedRes)
      ? relatedRes.map((item) => ({
          id: item.id ?? null,
          title: item.title ?? '',
          thumbnail_url: item.thumbnail_url ?? null,
          ins_ymdhms: item.ins_ymdhms ?? '',
        }))
      : []

    return {
      props: {
        id,
        initialData,
        relatedPosts,
        initialComments: []
      }
    }
  } catch (error) {
    return { notFound: true }
  }
}
