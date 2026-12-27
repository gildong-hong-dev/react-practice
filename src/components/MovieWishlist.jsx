import { useState } from "react";
import MovieDetail from './MovieDetail';
/* 일단은요 옵젝하나에다가 false true로 해당 객체를 가져 올거냐 아니냐를 찾는거잖슴?
때문에 해당 boolean값을 다 조회를 해봐야 겠죠? 
그래서 map이나 혹은 filter를 걸면 되지 않을까요
*/
function MovieWishlist() {
    let [movieList, setMovieList] = useState([{
        id: 1,
        title: '인터스텔라',
        isWished: false
    },
    {
        id: 2,
        title: '인셉션',
        isWished: false
    },
    {
        id: 3,
        title: '어벤져스',
        isWished: true
    },
    {
        id: 4,
        title: '기생충',
        isWished: true
    }]);
    // 참고 한거
    let movieTable = movieList.map(function (movie) {
        return (
            <MovieDetail key={movie.id} movie={movie} isWished={() => isWished(movie.id)} />
        )

    })
    // 

    let movieWished = movieList.filter(function (movie) {
        return movie.isWished === true
    }).map(function (movie) {
        return <p key={movie.id}>{movie.title} <button onClick={() => isWished(movie.id)}>개별 삭제</button></p>

    })

    function isWished(id) {
        const copy = movieList.map(function (movie) {
            if (movie.id === id) {
                return {
                    ...movie,
                    isWished: !movie.isWished
                }
            }
            return movie;
        })
        setMovieList(copy);
    }


    function listReset() {
        const copy = movieList.map(function (movie) {
            return {
                ...movie,
                isWished: false
            };
        })
        setMovieList(copy)
    }

    return (
        <div>
            <p>영화 목록</p>
            {
                movieTable
            }
            <p>====================</p>
            <p>내가 찜한 영화 {movieWished.length}개 </p>

            {
                movieWished
            }
            {movieWished.length === 0 ? '찜한 영화가 없습니다.' : <button onClick={listReset}>전체 해제</button>}
        </div>

    )

}

export default MovieWishlist;