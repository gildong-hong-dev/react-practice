function MovieDetail(props) {
    return (
        <>
            <p>{props.movie.title} <button onClick={props.isWished}>{props.movie.isWished ? '❤️ 찜 취소' : ' 🤍 찜하기'}</button></p>
        </>
    )

}



export default MovieDetail;