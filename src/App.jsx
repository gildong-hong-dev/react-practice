/* eslint-disable */
import { useState } from 'react';
import './App.css'





function App() {

  const author = '홍길동';

  const [posts, setPosts] = useState([{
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
    let copy = [...posts];

    if (posts[0].title === '강남 우동 맛집') {
      copy[0] = {
        ...posts[0],
        title: '여자 코트 추천'
      };
    } else {
      copy[0] = {
        ...posts[0],
        title: '강남 우동 맛집'
      };
    }

    setPosts(copy);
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



      {
        posts.map(function (post, index) {
          return <div className='post' key={index}>
            <h3 onClick={modalControl}>{post.like > 4 ? '🔥' : ''}{post.title} </h3>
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
      <ShoppingCart />
      <MovieTicket />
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

function ShoppingCart() {
  const [products, setProducts] = useState([
    { id: 1, name: '키보드', price: 30000, count: 2 },
    { id: 2, name: '마우스', price: 20000, count: 3 },
    { id: 3, name: '모니터', price: 150000, count: 1 }
  ]);

  let sumCount = 0;
  let sumPrice = 0;



  let productList = products.map(function (product, index) {
    return (
      <div key={product.id}>
        <p>{product.name}</p>
        <p>단가 : {product.price}</p>
        <button disabled={products[index].count <= 1} onClick={() => decreaseCnt(index)}>-</button>
        <span>{product.count}</span>
        <button disabled={products[index].count >= 10} onClick={() => increaseCnt(index)}>+</button>
        <p>상품 금액 {product.price * product.count}</p>
      </div>
    )
  })

  function increaseCnt(index) {
    if (products[index].count === 10) return;
    let copy = [...products];

    copy[index] = {
      ...products[index],
      count: products[index].count + 1
    };
    setProducts(copy);
  }

  function decreaseCnt(index) {
    if (products[index].count === 1) return;
    let copy = [...products];

    copy[index] = {
      ...products[index],
      count: products[index].count - 1
    };
    setProducts(copy);
  }


  function cntReset() {
    let copy = products.map(function (product) {
      return {
        ...product,
        count: 1
      }
    })
    setProducts(copy);
  }

  products.forEach(function (product) {
    sumCount += product.count;
    sumPrice += product.price * product.count;
  });

  return (
    <div>
      <p>장바구니</p>
      {
        productList
      }
      <p>총 구매 수량 : {sumCount}</p>
      <p>총 구매 금액 : {sumPrice}</p>
      <button onClick={cntReset}>수량 초기화</button>
    </div>

  )
  // 직접 작성
}




function MovieTicket() {

  const [tickets, setTickets] = useState([
    { id: 1, name: '성인', price: 15000, count: 0 },
    { id: 2, name: '청소년', price: 11000, count: 0 },
    { id: 3, name: '어린이', price: 8000, count: 0 }
  ]);

  let totalCount = 0;
  let totalSum = 0;

  tickets.forEach(ticket => {
    totalCount += ticket.count;
    totalSum += ticket.price * ticket.count;
  });

  let MoviePannel = tickets.map(function (ticket, index) {
    return (
      <div key={ticket.id}>
        <p>{ticket.name}</p>
        <p>{ticket.price}</p>
        <button onClick={() => decreaseCount(index)} >[-]</button>
        <span>{ticket.count}명</span>
        <button disabled={totalCount >= 8} onClick={() => increaseCount(index)}>[+]</button>
      </div>
    )
  })

  function increaseCount(index) {
    let copy = [...tickets];

    copy[index] = {
      ...tickets[index],
      count: tickets[index].count + 1
    };

    setTickets(copy);
  }

  function decreaseCount(index) {
    if (tickets[index].count <= 0) return;
    let copy = [...tickets];

    copy[index] = {
      ...tickets[index],
      count: tickets[index].count - 1
    };

    setTickets(copy);
  }

  function countReset() {
    let copy = tickets.map(function (ticket) {
      return {
        ...ticket,
        count: 0
      }
    })

    setTickets(copy)
  }



  return (
    <div>
      <p>영화관 예매</p>
      {
        MoviePannel
      }
      <div>
        <p>{tickets[0].name}    {tickets[0].count}</p>
        <p>{tickets[1].name}    {tickets[1].count}</p>
        <p>{tickets[2].name}    {tickets[2].count}</p>
      </div>
      <p>-----------------------</p>
      <p>총 관람 인원 {totalCount}명</p>
      <p>총 결제 금액 {totalSum}원</p>
      <button onClick={countReset}>전체 초기화</button><button disabled={totalCount === 0}>예매하기</button>
      <p>{totalCount === 8 ? '⚠ 최대 예매 가능 인원입니다.' : ''}</p>
    </div>
  )
}

export default App
