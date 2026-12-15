import { useState } from 'react';
import './App.css'

function App() {
  const blogTitle = 'My Blog';
  const author = '홍길동';

  const [post, setPost] = useState([{
    title: '강남 우동 맛집',
    author,
    date: '2026년 12월 15일'
  },
  {
    title: '리액트 공부 시작',
    author,
    date: '2026년 12월 14일'
  },
  {
    title: '자바스크립트 복습',
    author,
    date: '2026년 12월 13일'
  }]
  );

  return (
    <div className='App'>
      <div className='black-nav'>
        <p style={{ color: 'green', fontSize: '24px' }}>{blogTitle}</p>
      </div>

      <div className='post'>
        <h3>{post[0].title}</h3>
        <h4>작성자 : {post[0].author}</h4>
        <span style={{ color: 'skyblue', fontSize: '14px' }}>{post[0].date}</span>
      </div>
      <div className='post'>
        <h3>{post[1].title}</h3>
        <h4>작성자 : {post[1].author}</h4>
        <span style={{ color: 'blue', fontSize: '14px' }}>{post[1].date}</span>
      </div>
      <div className='post'>
        <h3>{post[2].title}</h3>
        <h4>작성자 : {post[2].author}</h4>
        <span style={{ color: 'orange', fontSize: '14px' }}>{post[2].date}</span>
      </div>

    </div>
  )
}

export default App
