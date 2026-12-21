/* eslint-disable */
import { useState } from 'react';
import './App.css'





function App() {

  const author = '홍길동';

  const [post, setPost] = useState([{
    title: '자바스크립트 복습',
    author,
    date: '2026년-12월-13일',
    like: 0
  },
  {
    title: '강남 우동 맛집',
    author,
    date: '2026년-12월-15일',
    like: 0
  },
  {
    title: '리액트 공부 시작',
    author,
    date: '2026년-12월-14일',
    like: 0
  }]);

  const [Ascending, isAscending] = useState(true);

  const [modal, setModal] = useState(false);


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
    let copy = [...post];
    let copyAscending = Ascending;

    if (copyAscending) {
      copy.sort((a, b) => a.title.localeCompare(b.title));
      copyAscending = false;
    } else {
      copy.sort((a, b) => b.title.localeCompare(a.title));
      copyAscending = true;
    }

    isAscending(copyAscending);
    setPost(copy);
  }

  function dateSort() {
    let copy = [...post];

    copy.sort((a, b) => b.date.trim().localeCompare(a.date.trim()));

    setPost(copy);
  }



  function likeSort() {
    let copy = [...post];

    copy.sort((a, b) => b.like - a.like);

    setPost(copy);
  }


  function modalControl() {
    setModal(!modal);
  }


  return (
    <div className='App'>

      <Header />
      <button onClick={changeTitle}>제목 변경</button>
      <button onClick={likeReset}>좋아요 초기화</button>
      <button onClick={titleSort}>{Ascending === false ? '역순 정렬' : '오름차순 정렬'}</button>
      <button onClick={likeSort}>좋아요 정렬</button>
      <button onClick={dateSort}>날짜 정렬</button>

      <div className='post'>
        <h3 onClick={modalControl}>{post[0].like > 4 ? '🔥' : ''}{post[0].title} </h3>
        <h4 style={{ fontSize: '18px' }}>{post[0].author}</h4>
        <p style={{ color: 'orange', fontSize: '14px' }}><span onClick={() => increaseLike(0)}>👍</span>{post[0].like} <span onClick={() => decreaseLike(0)}>👎</span></p>
      </div>
      <div className='post'>
        <h3 onClick={modalControl}>{post[1].like > 4 ? '🔥' : ''}{post[1].title}</h3>
        <h4 style={{ fontSize: '18px' }}>{post[1].author}</h4>
        <p style={{ color: 'orange', fontSize: '14px' }}><span onClick={() => increaseLike(1)}>👍</span>{post[1].like} <span onClick={() => decreaseLike(1)}>👎</span></p>
      </div>
      <div className='post'>
        <h3 onClick={modalControl}>{post[2].like > 4 ? '🔥' : ''}{post[2].title}</h3>
        <h4 style={{ fontSize: '18px' }}>{post[2].author}</h4>
        <p style={{ color: 'orange', fontSize: '14px' }}><span onClick={() => increaseLike(2)}>👍</span>{post[2].like} <span onClick={() => decreaseLike(2)}>👎</span></p>
      </div>
      <div>
        <span>좋아요 합산 : {likeSum()}</span>
      </div>
      {
        modal === true ? <Modal /> : null
      }

      <Faq />
      <Faq />
      <Faq />
      <Footer />
      <LikeButton />
      <LikeButton />
      <LikeButton />
      <QuantityControl />
      <QuantityControl />
      <QuantityControl />
      <ProductDetail />
      <ProductDetail />
      <PasswordInput />
      <PasswordInput />
    </div >
  )
}


function Header() {
  let blogTitle = 'My blog';
  return (
    <div className='black-nav'>
      <p style={{ color: 'green', fontSize: '24px' }}>{blogTitle}</p>
    </div>
  );
}

function Modal() {
  return (
    <div className='modal'>
      <h4>제목</h4>
      <p>날짜</p>
      <p>상세내용</p>
      <button>닫기</button>
    </div>
  );
}


let Footer = () => {
  return (
    <div>
      <p>저작권자 : 홍길동</p>
      <p>해당 게시글의 저작권은 홍길동에게 있습니다.</p>
    </div>
  );
}

function LikeButton() {
  let [likeCount, setLikeCount] = useState(0);

  function likeCnting() {
    let copy = likeCount;
    setLikeCount(copy + 1);
  }

  return (
    <div>
      <p onClick={likeCnting}>👍 {likeCount}</p>
    </div>
  );
}

function QuantityControl() {
  let [productCount, setProductCount] = useState(0);
  let productPrice = productCount * 10000;

  function increaseCount() {
    if (productCount < 10)
      setProductCount(productCount + 1);

  }

  function decreaseCount() {
    if (productCount > 0)
      setProductCount(productCount - 1);
  }

  function countReset() {
    setProductCount(0);
  }


  return (
    <>
      <div>
        <span >수량</span>
        <button disabled={productCount <= 0} style={{ margin: '0 10px' }} onClick={decreaseCount}>[ - ]</button>
        <span style={{ margin: '0 10px' }}>{productCount}</span>
        <button disabled={productCount >= 10} style={{ margin: '0 10px' }} onClick={increaseCount}>[ + ]</button>
      </div>
      <div>
        <span>금액</span>
        <span style={{ margin: '0 10px' }}>{productPrice.toLocaleString('ko-KR')}원</span>
        <button style={{ margin: '0 10px' }} onClick={countReset}>초기화</button>
        <p>{productCount === 10 ? '최대 구매 수량입니다.' : ''}</p>
      </div>
    </>
  )
}

function Faq() {
  let [isOpen, setIsOpen] = useState(false);

  function toggleFaq() {
    setIsOpen(!isOpen);
  }

  return (
    <div>
      <p onClick={toggleFaq}>{isOpen ? '▼ ' : '▶'}배송은 얼마나 걸리나요?</p>
      <p>{isOpen ? '평균 2~3일 소요됩니다.' : ''}</p>
    </div>
  )
}

function ProductDetail() {
  let [isOpen, setIsOpen] = useState(false);

  function detailToggle() {
    setIsOpen(!isOpen);
  }

  function detailRender() {
    return (
      <>
        <p>제조사 : Logitech</p>
        <p>색상 : 블랙</p>
        <p>배송비 : 무료</p>
        <p onClick={detailToggle}>[닫기]</p>
      </>
    )
  }

  return (
    <>
      <div>
        <p>기계식 키보드</p>
        <p>120,000원</p>
        <p onClick={detailToggle}>{isOpen ? '상세정보 보기 ▲' : '상세정보 보기 ▼'}</p>
      </div>
      <div>
        {isOpen ? detailRender() : ''}
      </div>
    </>
  )
}

function PasswordInput() {
  let [isVision, setIsVision] = useState(false);

  function passwordVision() {
    console.log(document.querySelector('#aaa').value);
    setIsVision(!isVision);
  }

  return (
    <div>
      <p>비밀번호</p>
      <input type={isVision ? "text" : "password"} /> <button onClick={passwordVision}>{isVision ? '[비밀번호 숨기기]' : '[비밀번호 보기]'}</button>
      {isVision ? <p>⚠ 비밀번호가 표시되고 있습니다.</p> : ''}
    </div>
  )
}


export default App
