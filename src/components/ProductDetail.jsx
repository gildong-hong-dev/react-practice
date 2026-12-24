import { useState } from 'react';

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

export default ProductDetail;
