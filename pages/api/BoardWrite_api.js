import api from '../api/api';

export async function save01(title, content, privew, board_type) {
    const token = localStorage.getItem('blog_token'); // 저장된 토큰 가져오기
    try {
        const response = await fetch(`${api}/api/blog/BoardInsert`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            title: title,
            board_type : board_type,
            content: content,
            privew : privew
          }),
        });
  
        if (response.ok) {
          const result = await response.json();
          return result.id; // 신규 생성된 ID 반환
        } else {
          return false;
        }
      } catch (error) {
        return false;
      }
}

export async function save02(id, commentData, ins_user_id) {
  try {
      const response = await fetch(`${api}/api/blog/BoardInsert2`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: id,
          commentData: commentData,
          ins_user_id : ins_user_id,
        }),
      });

      if (response.ok) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      return false;
    }
}

export async function update01(title, content, privew, id) {
    const token = localStorage.getItem('blog_token');
    try {
        const response = await fetch(`${api}/api/blog/BoardUpdate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            title: title,
            content: content,
            privew : privew,
            id : id
          }),
        });
  
        if (response.ok) {
          return true;
        } else {
          return false;
        }
      } catch (error) {
        return false;
      }
}

export async function Search01(board_id, isLoggedIn) {
    try {
        const response = await fetch(`${api}/api/blog/BoardSearch`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            board_id: board_id,
            isLoggedIn : isLoggedIn
          }),
        });
  
        if (response.ok) {
          const data = await response.json();
          return data;
        } else {
          // 조회실패
        }
      } catch (error) {
        // 조회실패
      }
}

export async function Search02(board_id) {
  try {
      const response = await fetch(`${api}/api/blog/BoardSearch2`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          board_id: board_id,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        return data;
      } else {
        // 조회실패
      }
    } catch (error) {
      // 조회실패
    }
}

export async function Search03(board_id) {
  try {
      const response = await fetch(`${api}/api/blog/BoardSearch3`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          board_id: board_id,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        return data;
      } else {
        // 조회실패
      }
    } catch (error) {
      // 조회실패
    }
}

export async function Search04(board_id) {
  try {
      const response = await fetch(`${api}/api/blog/BoardSearch4`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          board_id: board_id,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        return data;
      } else {
        // 조회실패
      }
    } catch (error) {
      // 조회실패
    }
}

export async function upload01(html, board_type, board_id) {
  const token = localStorage.getItem('blog_token');
  try {
      const chunkSize = 100000;
      let start = 0;
      let end = chunkSize;
      let finalResponse = null;

      while (start < html.length) {
          const chunk = html.substring(start, end);
          const response = await fetch(`${api}/api/blog/board/upload?board_type=${board_type}&board_id=${board_id}`, {
              method: 'POST',
              headers: {
                  'Content-Type': 'text/plain',
                  'Authorization': `Bearer ${token}`
              },
              body: chunk,
          });

          if (!response.ok) throw new Error('Upload failed');
          start = end;
          end = start + chunkSize;

          if (start >= html.length) {
              const lastChunkResponse = await fetch(`${api}/api/blog/board/upload?board_type=${board_type}&board_id=${board_id}`, {
                  method: 'POST',
                  headers: {
                      'Content-Type': 'text/plain',
                      'Authorization': `Bearer ${token}`
                  },
                  body: 'LASTCHUNK',
              });
              finalResponse = await lastChunkResponse.text();
          }
      }
      return finalResponse;
  } catch (error) {
      return html;
  }
}

export async function fileStatUpdate(id) {
  // ... (기존 로직 유지)
}

export async function delete01(id) {
  const token = localStorage.getItem('blog_token');
  try {
    const response = await fetch(`${api}/api/blog/BoardDelete`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ id }),
    });

    if (response.ok) {
      return true;
    } else {
      return false;
    }
  } catch (error) {
    return false;
  }
}

export async function ThumbnailUpload(formData) {
  const token = localStorage.getItem('blog_token');
  try {
    const response = await fetch(`${api}/api/blog/ThumbnailUpload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData,
    });

    if (response.ok) {
      return true;
    } else {
      return false;
    }
  } catch (error) {
    return false;
  }
}
