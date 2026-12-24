import { useState } from 'react';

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

export default QuantityControl;
