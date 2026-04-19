import { SitemapSearch } from './api/Sitemap_api'

const EXTERNAL_DATA_URL = 'https://www.develop-blog.pe.kr'

function generateSiteMap(posts) {
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>${EXTERNAL_DATA_URL}</loc>
     </url>
     <url>
       <loc>${EXTERNAL_DATA_URL}/board/BoardList</loc>
     </url>
     ${posts
       .map(({ id, title }) => {
         const slug = encodeURIComponent(title?.replace(/\s+/g, '-'))
         return `
       <url>
           <loc>${`${EXTERNAL_DATA_URL}/board/BoardWrite?id=${id}&amp;content=${slug}`}</loc>
           <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
       </url>
     `;
       })
       .join('')}
   </urlset>
 `;
}

function SiteMap() {}

export async function getServerSideProps({ res }) {
  const posts = await SitemapSearch();
  const sitemap = generateSiteMap(posts);

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}

export default SiteMap;
