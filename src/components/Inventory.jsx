import { useState } from "react";
import ProductCard from "./ProductCard";

function Inventory() {
    const [products, setProducts] = useState([
        { id: 1, name: '키보드', stock: 5 },
        { id: 2, name: '마우스', stock: 2 },
        { id: 3, name: '모니터', stock: 0 }
    ]);

    let setInventory = products.map(function (product, index) {
        return (
            <ProductCard key={product.id} product={product} increaceStock={() => increaceStock(index)} decreaceStock={() => decreaceStock(index)} />
        )
    })

    function increaceStock(index) {
        let copy = [...products]

        copy[index] = {
            ...products[index],
            stock: products[index].stock + 1

        };
        setProducts(copy);
    }

    function decreaceStock(index) {
        if (products[index].stock <= 0) return;

        let copy = [...products]

        copy[index] = {
            ...products[index],
            stock: products[index].stock - 1

        };
        setProducts(copy);
    }

    let totalStock = 0;
    let stockOut = 0;

    products.forEach(product => {
        totalStock += product.stock;
        // 혹시나 음수 이슈
        if (product.stock === 0)
            stockOut += 1;

    });




    return (
        <div>
            <p>상품 제고 관리</p>
            {
                setInventory
            }

            <p>---------------------</p>
            <p>전체 재고 {totalStock}개</p>
            <p>품절 상품 {stockOut}개</p>

        </div>

    )
}

export default Inventory;