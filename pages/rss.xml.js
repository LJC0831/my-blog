import { RSSSearch } from './api/Sitemap_api'

const EXTERNAL_DATA_URL = 'https://www.develop-blog.pe.kr'

function generateRSS(posts) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>LJC Developer Blog</title>
    <link>${EXTERNAL_DATA_URL}</link>
    <description>LJC의 개인 기술 블로그 및 포트폴리오입니다.</description>
    <language>ko</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${EXTERNAL_DATA_URL}/rss.xml" rel="self" type="application/rss+xml" />
    ${posts
      .map(({ id, title, privew_content, ins_ymdhms }) => {
        return `
    <item>
      <title><![CDATA[${title}]]></title>
      <link>${EXTERNAL_DATA_URL}/posts/${id}</link>
      <description><![CDATA[${privew_content || ''}]]></description>
      <pubDate>${new Date(ins_ymdhms).toUTCString()}</pubDate>
      <guid>${EXTERNAL_DATA_URL}/posts/${id}</guid>
    </item>`;
      })
      .join('')}
  </channel>
</rss>`;
}

function RSS() {}

export async function getServerSideProps({ res }) {
  const posts = await RSSSearch();
  const rss = generateRSS(posts);

  res.setHeader('Content-Type', 'text/xml');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.write(rss);
  res.end();

  return {
    props: {},
  };
}

export default RSS;
