import { useState } from 'react';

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

export default ShoppingCart;
