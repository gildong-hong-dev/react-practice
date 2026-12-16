/* eslint-disable */
import { useState } from 'react';
import './App.css'

function App() {
  const blogTitle = 'My Blog';
  const author = '홍길동';

  const [post, setPost] = useState([{
    title: '강남 우동 맛집 🎶',
    author,
    date: '2026년 12월 15일',
    like: 0
  },
  {
    title: '리액트 공부 시작',
    author,
    date: '2026년 12월 14일',
    like: 0
  },
  {
    title: '자바스크립트 복습',
    author,
    date: '2026년 12월 13일',
    like: 0
  }]
  );

  function increaseLike(index) {
    // 1. 기존 배열 복사
    const copy = [...post];

    // 2. 해당 index의 객체 복사하면서 like 증가
    copy[index] = { ...post[index], like: post[index].like + 1 };

    // 3. setPost로 변경 요청
    setPost(copy);
  }

  function changeTitle() {
    const copy = [...post];

    // 2. 해당 index의 객체 복사하면서 like 증가
    copy[0] = { ...post[0], title: '여자코트 추천' };

    // 3. setPost로 변경 요청
    setPost(copy);
  }

  return (
    <div className='App'>
      <div className='black-nav'>
        <p style={{ color: 'green', fontSize: '24px' }}>{blogTitle}</p>
      </div>

      <div className='post'>
        <h3 onClick={() => changeTitle()}>{post[0].title}</h3>
        <h4>작성자 : {post[0].like >= 5 ? '🔥 like 5회 이상' : post[0].author} <span onClick={() => increaseLike(0)}>👍</span> {post[0].like}</h4>
        <span style={{ color: 'skyblue', fontSize: '14px' }}>{post[0].date}</span>
      </div>


      <div className='post'>
        <h3>{post[1].title}</h3>
        <h4>작성자 : {post[1].author} <span onClick={() => increaseLike(1)}>👍</span> {post[1].like}</h4>
        <span style={{ color: 'blue', fontSize: '14px' }}>{post[1].date}</span>
      </div>
      <div className='post'>
        <h3>{post[2].title}</h3>
        <h4>작성자 : {post[2].author} <span onClick={() => increaseLike(2)}>👍</span> {post[2].like}</h4>
        <span style={{ color: 'orange', fontSize: '14px' }}>{post[2].date}</span>
      </div>

    </div >
  )
}

export default App
