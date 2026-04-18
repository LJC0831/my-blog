import api from '../api/api';
import {exchangeString01 } from './api';

export async function login01(pwd) {
    try {
        pwd = exchangeString01(pwd);
        const response = await fetch(`${api}/api/blog/login01`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            pwd: pwd,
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
 
export async function Search01() {
    try {
        const response = await fetch(`${api}/api/blog/boardTypeSearch01`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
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
