import { useState } from 'react';
import './App.css'

function App() {
  const blogTitle = 'My Blog';
  const author = '홍길동';
  let [글제목, b] = useState('남자 코트 추천');
  let [logo, setLoge] = useState('ReactBlog')


  const post1 = {
    title: '강남 우동 맛집',
    author,
    date: '2026년 12월 15일'
  };

  const post2 = {
    title: '리액트 공부 시작',
    author,
    date: '2026년 12월 14일'
  };

  return (
    <div className='App'>
      <div className='black-nav'>
        <p style={{ color: 'green', fontSize: '24px' }}>{blogTitle}</p>
      </div>

      <div className='post'>
        <h3>{post1.title}</h3>
        <h4>작성자 : {post1.author}</h4>
        <span style={{ color: 'skyblue', fontSize: '14px' }}>{post1.date}</span>
      </div>
      <div className='post'>
        <h3>{post2.title}</h3>
        <h4>작성자 : {post2.author}</h4>
        <span style={{ color: 'blue', fontSize: '14px' }}>{post2.date}</span>
      </div>

    </div>
  )
}

export default App
