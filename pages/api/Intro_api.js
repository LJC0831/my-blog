
import api from '../api/api';

function getAuthHeaders(extra = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('blog_token') : null;
  return {
    ...extra,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function save01(subejct, content) {
    try {
      const response = await fetch(`${api}/api/blog/IntroInsert`, {
        method: 'POST',
        headers: getAuthHeaders({
          'Content-Type': 'application/json',
        }),
        body: JSON.stringify({subejct, content}),
      });
      if (response.ok) {
        // 성공적으로 저장됨
      } else {
        // 저장 실패
      }
    } catch (error) {
    }
  }

export async function Search01() {
    try {
        const response = await fetch(`${api}/api/blog/IntroSearch`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        if (response.ok) {
          // 성공적으로 저장됨
          const data = await response.json(); // JSON 데이터를 파싱
          return data; // 데이터 반환
        } else {
          // 저장 실패
        }
      } catch (error) {
      }
}

export async function upload01(html, board_type, board_id) {
  try {
      const chunkSize = 1024 * 50; // 각 덩어리의 크기 (예: 1KB * 50)
      const chunks = [];
      for (let i = 0; i < html.length; i += chunkSize) {
        chunks.push(html.slice(i, i + chunkSize));
      }
      for (let i = 0; i <chunks.length; i ++) {
        const isLastChunk = i === chunks.length - 1;
        const response = await fetch(`${api}/api/blog/board/upload?board_type=${board_type}&board_id=${board_id}`, {
          method: 'POST',
          headers: getAuthHeaders({
            'Content-Type': 'text/plain',
          }),
          body: isLastChunk ? chunks[i] + 'LASTCHUNK' : chunks[i] 
        });
        if (response.ok) {
          if (response.status === 201) {
          } else {
            // 성공적으로 저장됨
            const data = await response.text(); // JSON 데이터를 파싱
            return data; // 데이터 반환
          }
        } 
      }
    } catch (error) {
    }
}

export async function fileStatUpdate() {
  try {
      const response = await fetch(`${api}/api/blog/board/fileStatUpdate`, {
        method: 'POST',
        headers: getAuthHeaders({
          'Content-Type': 'application/json',
        }),
      });
      if (response.ok) {
      } else {
        // 저장 실패
      }
    } catch (error) {
    }
}