import api from '../api/api';

export async function Search01(board_type) {
    try {
        const response = await fetch(`${api}/api/blog/BoardListSearch`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            board_type: board_type,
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

export async function Search02(keyword) {
    try {
        const response = await fetch(`${api}/api/blog/BoardListSearch02`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            keyword: keyword,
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
