/* eslint-disable */
import { useState } from 'react';
import './App.css'

function App() {
  const blogTitle = 'My Blog';
  const author = '홍길동';
  let cnt = 0;

  const [post, setPost] = useState([{
    title: '자바스크립트 복습',
    author,
    date: '2026년 12월 13일',
    like: 0
  },
  {
    title: '강남 우동 맛집',
    author,
    date: '2026년 12월 15일',
    like: 0
  },
  {
    title: '리액트 공부 시작',
    author,
    date: '2026년 12월 14일',
    like: 0
  }]
  );

  const [isAscending, setIsAscending] = useState(true);

  function increaseLike(index) {
    // 1. 일단 복사를 할것
    let copy = [...post];
    // 2. 복사된곳에 처리할 로직 적기
    copy[index] = {
      ...post[index],
      like: post[index].like + 1
    };
    // 3. 해당 결과 리턴하기
    setPost(copy);
  }

  function decreaseLike(index) {
    if (post[index].like <= 0) return;

    let copy = [...post];
    copy[index] = {
      ...post[index],
      like: post[index].like - 1
    };
    setPost(copy);
  }

  function likeReset() {
    let copy = [...post];

    copy.forEach((element, index) => {
      copy[index] = {
        ...element,
        like: 0
      }
    });

    setPost(copy);
  }

  function changeTitle() {
    let copy = [...post];

    if (post[0].title === '강남 우동 맛집') {
      copy[0] = {
        ...post[0],
        title: '여자 코트 추천'
      };
    } else {
      copy[0] = {
        ...post[0],
        title: '강남 우동 맛집'
      };
    }

    setPost(copy);
  }

  function likeSum() {
    let sum = 0;

    for (let i = 0; i < post.length; i++) {
      sum += post[i].like
    }

    return sum;
  }

  function titleSort() {
    let copyPost = [...post];
    let copyAscending = isAscending;
    if (copyAscending) {
      copyPost.sort((a, b) => a.title.localeCompare(b.title));
      copyAscending = false;
    } else {
      copyPost.sort((a, b) => b.title.localeCompare(a.title));
      copyAscending = true;
    }


    setPost(copyPost);
    setIsAscending(copyAscending);

  }

  function likeSort() {
    let copy = [...post];
    copy.sort((a, b) => b.like - a.like);

    setPost(copy);
  }

  return (
    <div className='App'>
      <div className='black-nav'>
        <p style={{ color: 'green', fontSize: '24px' }}>{blogTitle}</p>
      </div>
      <button onClick={() => changeTitle()}>제목 변경</button><button onClick={likeReset}>좋아요 초기화</button>
      <button onClick={titleSort}>{isAscending === true ? '오름차순 정렬' : '역순 정렬'}</button>
      <button onClick={likeSort}>좋아요 순</button>
      <div className='post'>
        <h3>{post[0].like > 4 ? '🔥' : ''}{post[0].title} </h3>
        <h4 style={{ fontSize: '18px' }}>{post[0].author}</h4>
        <p style={{ color: 'orange', fontSize: '14px' }}><span onClick={() => increaseLike(0)}>👍</span>{post[0].like} <span onClick={() => decreaseLike(0)}>👎</span></p>
      </div>
      <div className='post'>
        <h3>{post[1].like > 4 ? '🔥' : ''}{post[1].title}</h3>
        <h4 style={{ fontSize: '18px' }}>{post[1].author}</h4>
        <p style={{ color: 'orange', fontSize: '14px' }}><span onClick={() => increaseLike(1)}>👍</span>{post[1].like} <span onClick={() => decreaseLike(1)}>👎</span></p>
      </div>
      <div className='post'>
        <h3>{post[2].like > 4 ? '🔥' : ''}{post[2].title}</h3>
        <h4 style={{ fontSize: '18px' }}>{post[2].author}</h4>
        <p style={{ color: 'orange', fontSize: '14px' }}><span onClick={() => increaseLike(2)}>👍</span>{post[2].like} <span onClick={() => decreaseLike(2)}>👎</span></p>
      </div>
      <div>
        <span>{likeSum()}</span>
      </div>

    </div>
  )
}

export default App
