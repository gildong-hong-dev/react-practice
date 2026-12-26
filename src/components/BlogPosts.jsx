import { useState } from 'react';
import Modal from './Modal.jsx';

function BlogPosts() {
  const [selectedId, setSelectedId] = useState(null);

  const author = '홍길동';

  const [posts, setPosts] = useState([{
    id: 1,
    title: '자바스크립트 복습',
    author,
    date: '2026년-12월-13일',
    like: 0
  },
  {
    id: 2,
    title: '강남 우동 맛집',
    author,
    date: '2026년-12월-15일',
    like: 0
  },
  {
    id: 3,
    title: '리액트 공부 시작',
    author,
    date: '2026년-12월-14일',
    like: 0
  }]);


  const [Ascending, isAscending] = useState(true);

  let selectPost = posts.find(function (post) {
    return post.id === selectedId;
  })



  function increaseLike(index) {
    // 1. 일단 복사를 할것
    let copy = [...posts];
    // 2. 복사된곳에 처리할 로직 적기
    copy[index] = {
      ...posts[index],
      like: posts[index].like + 1
    };
    // 3. 해당 결과 리턴하기
    setPosts(copy);
  }

  function decreaseLike(index) {
    if (posts[index].like <= 0) return;

    let copy = [...posts];

    copy[index] = {
      ...posts[index],
      like: posts[index].like - 1
    };
    setPosts(copy);
  }

  function likeReset() {
    const copy = posts.map(function (post) {
      return {
        ...post,
        like: 0
      }
    })
    setPosts(copy);
  }

  // function likeReset() {
  //   let copy = [...posts];

  //   copy.forEach((element, index) => {
  //     copy[index] = {
  //       ...element,
  //       like: 0
  //     }
  //   });

  //   setPosts(copy);
  // }

  function changeTitle() {
    const updatedPosts = posts.map(function (post) {
      if (post.id === selectedId) {
        const updatedPost = {
          ...post,
          title: '여자 코트 추천'
        };
        return updatedPost;
      }
      return post;
    });
    setPosts(updatedPosts)
  }

  function likeSum() {
    let sum = 0;

    for (let i = 0; i < posts.length; i++) {
      sum += posts[i].like
    }

    return sum;
  }

  function titleSort() {
    let copy = [...posts];
    let copyAscending = Ascending;

    if (copyAscending) {
      copy.sort((a, b) => a.title.localeCompare(b.title));
      copyAscending = false;
    } else {
      copy.sort((a, b) => b.title.localeCompare(a.title));
      copyAscending = true;
    }

    isAscending(copyAscending);
    setPosts(copy);
  }

  function dateSort() {
    let copy = [...posts];

    copy.sort((a, b) => b.date.trim().localeCompare(a.date.trim()));

    setPosts(copy);
  }

  function likeSort() {
    let copy = [...posts];

    copy.sort((a, b) => b.like - a.like);

    setPosts(copy);
  }

  function selectedModal(id) {
    if (selectedId === id) {
      setSelectedId(null);
      return;
    }
    setSelectedId(id);
  }

  function closeModal() {
    setSelectedId(null);
  }



  return (
    <>
      <button onClick={changeTitle}>제목 변경</button>
      <button onClick={likeReset}>좋아요 초기화</button>
      <button onClick={titleSort}>{Ascending === false ? '역순 정렬' : '오름차순 정렬'}</button>
      <button onClick={likeSort}>좋아요 정렬</button>
      <button onClick={dateSort}>날짜 정렬</button>

      {
        posts.map(function (post, index) {
          return <div className='post' key={post.id}>
            <h3 onClick={() => selectedModal(post.id)}>{post.like > 4 ? '🔥' : ''}{post.title} </h3>
            <h4 style={{ fontSize: '18px' }}>{post.author}</h4>
            <p style={{ color: 'orange', fontSize: '14px' }}>
              <span onClick={() => increaseLike(index)}>👍</span>{post.like}
              <span onClick={() => decreaseLike(index)}>👎</span>
            </p>
          </div>
        })
      }
      <div>
        <span>좋아요 합산 : {likeSum()}</span>
      </div>
      {
        selectedId !== null ? < Modal selectPost={selectPost} closeModal={closeModal} changeTitle={changeTitle} /> : null
      }
    </>
  );
}

export default BlogPosts;
