function ProductCard(props) {
    console.log(props.product.id)

    return (
        <div>
            <p>{props.product.name}</p>
            <p>재고 {props.product.stock}개</p>
            <p>{props.product.stock > 0 ? '판매 가능 🟢' : '품절 🔴'}</p>
            <p><button onClick={props.decreaceStock} disabled={props.product.stock === 0}>출고</button><button onClick={props.increaceStock}>입고</button></p>
        </div>
    )
}

export default ProductCard;