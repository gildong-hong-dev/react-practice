import { useState } from "react";

const initialProducts = [
    { id: 101, name: '키보드', price: 30000, stock: 5 },
    { id: 205, name: '마우스', price: 20000, stock: 3 },
    { id: 307, name: '모니터', price: 150000, stock: 0 }
];


function ProductManager() {
    const [products, setProducts] = useState(initialProducts);
    const [productName, setProductName] = useState('');
    const [productPrice, setProductPrice] = useState('');
    const [productStock, setProductStock] = useState('');
    const [searchKeyword, setSearchKeyword] = useState('');

    const filteredProducts = products.filter(function (product) {
        return product.name.includes(searchKeyword);
    });
    
    const productList = filteredProducts.map(function (product) {
        return (
            <div key={product.id}>
                <p>{product.name}</p>
                <p>가격 : {product.price.toLocaleString('ko-KR')}</p>
                <p>재고 : {product.stock}</p>
                <p>상태 : {product.stock ? '🟢 판매중' : '🔴 품절'}</p>
                <p>
                    <button disabled={product.stock <= 0} onClick={() => decreaseStock(product.id)}>
                        재고 -1
                    </button>
                    <button onClick={() => increaseStock(product.id)}>
                        재고 +1
                    </button>
                    <button onClick={() => deleteProduct(product.id)}>
                        삭제
                    </button>
                </p>
                <p></p>
                <p>-------------------------------------------------------------------</p>
            </div>
        )
    })
    // 상품 추가
    function addProduct() {
        if (productName.trim() === '') return alert('품목 이름 이슈');
        if (productPrice.trim() === '' || Number(productPrice) <= 0) return alert('가격 이슈');
        if (productStock.trim() === '' || Number(productStock) < 0) return alert('재고 이슈');

        const newProduct = {
            id: crypto.randomUUID(),
            name: productName,
            price: Number(productPrice),
            stock: Number(productStock)
        }

        const copy = [...products, newProduct];

        setProducts(copy);
        inputReset();
    }

    // 입력 초기화 
    function inputReset() {
        setProductName('');
        setProductPrice('');
        setProductStock('');
    }

    // 재고 - 1  매번 까먹음 수정하는 부분 map
    function decreaseStock(targetId) {
        const copy = products.map(function (product) {
            const newStock = product.stock - 1

            if (product.id === targetId && newStock >= 0) {
                return {
                    ...product,
                    stock: newStock
                };
            }
            return product;
        })

        setProducts(copy)
    }

    // 재고 +1 매번 까먹음 수정하는 부분 map
    function increaseStock(targetId) {
        const copy = products.map(function (product) {

            if (product.id === targetId) {
                return {
                    ...product,
                    stock: product.stock + 1
                };
            }
            return product;
        })

        setProducts(copy)
    }

    // product 삭제 
    function deleteProduct(targetId) {
        const remainingProducts = products.filter(function (product) {
            return product.id !== targetId;
        })

        setProducts(remainingProducts);
    }

    // 품절된 상품 리스트
    const outOfStockProducts = products.filter(function (product) {
        return product.stock === 0;
    })

    // 등록된 상품 전체 금액, 수량
    let totalPrice = 0;
    let totalStock = 0;

    products.forEach(product => {
        totalPrice += product.price * product.stock;
        totalStock += product.stock;
    });


    function supplyProducts() {
        const updatedProducts = products.map(function (product) {
            if (product.stock <= 3) {
                return {
                    ...product,
                    stock: product.stock + 10
                };
            }
            return product;
        })
        setProducts(updatedProducts);
    }


    return (
        <div>
            <div>
                <p>상품 관리</p>
                <p>상품명 : <input value={productName} onChange={(e) => setProductName(e.target.value)} type="text" /></p>
                <p>가격 : <input value={productPrice} onChange={(e) => setProductPrice(e.target.value)} type="number" /></p>
                <p>재고 : <input value={productStock} onChange={(e) => setProductStock(e.target.value)} type="number" /></p>
                <p>
                    <button onClick={() => addProduct()}>상품 등록</button>
                    <button onClick={() => inputReset()}>입력 초기화</button>
                </p>
                <p></p>
                <p>-----------------------------------------------------------------------</p>
                <div>
                    <p>상품 검색<input value={searchKeyword} onChange={(e) => setSearchKeyword(e.target.value)} type="text" /></p>
                    <p> {filteredProducts.length ? `검색 결과 ${filteredProducts.length}건` : '검색 결과가 없습니다.'}</p>

                </div>

            </div>
            {
                productList
            }
            <div>
                <button onClick={supplyProducts}>재고 부족 상품 일괄 보충</button>
                <p>전체 상품 : {products.length}종</p>
                <p>판매중 상품 : {products.length - outOfStockProducts.length}종</p>
                <p>품절 상품 : {outOfStockProducts.length}종</p>
                <p>전체 재고 수량 : {totalStock}개</p>
                <p>전체 재고 금액 : {totalPrice.toLocaleString("ko-KR")}원</p>
            </div>

        </div>

    )

}

export default ProductManager;