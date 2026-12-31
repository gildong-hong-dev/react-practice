import { useState } from "react";

const initialBooks = [
    { id: 101, title: '자바스크립트 입문', author: '김철수', isRented: false },
    { id: 205, title: '리액트 기초', author: '이영희', isRented: true },
    { id: 307, title: '자바스크립트 심화', author: '박민수', isRented: false },
    { id: 412, title: 'Node.js 실전', author: '최지원', isRented: true },
    { id: 508, title: 'MySQL 활용', author: '김철수', isRented: false }
];

function BookManager() {
    const [books, setBooks] = useState(initialBooks);
    const [includeTitle, setIncludeTitle] = useState('');
    // 잊어먹어서 찾아봄 map으로 굴리면 true false만 반환하고 filter로 잡아줘야 옵젝 형태로 반환
    const includeInit = books.filter(function (book) {
        return book.title.includes(includeTitle);
    })
    // 필터로 거른 const 넣어주기
    const bookList = includeInit.map(function (book) {
        return (
            <div key={book.id}>
                <p>{book.title}</p>
                <p>저자 : {book.author}</p>
                <p>상태 : {book.isRented ? '🔴 대여 불가능' : '🟢 대여 가능'}</p>
                <button onClick={() => checkOutBook(book.id)}>{book.isRented ? '반납하기' : '대여하기'}</button>
                <p>--------------------------------------------------------------</p>
            </div>
        )
    })

    const filteredBooks = books.filter(function (book) {
        return book.isRented === false;
    })
    // value includeTitle 를 까먹지 말자 
    function initReset() {
        setIncludeTitle('');
    }

    function checkOutBook(id) {
        const checkOut = books.map(function (book) {
            if (book.id != id) return book;
            return {
                ...book,
                isRented: !book.isRented
            };
        });
        setBooks(checkOut);
    }

    function retrieveBook() {
        const copy = books.map(function (book) {
            if (book.isRented === false) return book;

            return {
                ...book,
                isRented: false
            };
        })
        setBooks(copy);
    }

    return (
        <div>
            <p>도서 대여 관리</p>
            <p>도서 검색 <input value={includeTitle} type="text" onChange={(e) => setIncludeTitle(e.target.value)} />
                <button onClick={() => initReset()}>검색 초기화</button></p>
            <p>{bookList.length ? `검색 결과 : ${bookList.length}권` : '검색 결과가 없습니다.'}</p>

            {
                bookList
            }

            <div>
                <p>전체 도서 : {books.length}권</p>
                <p>대여 가능 : {filteredBooks.length}권</p>
                <p>대여 중 : {books.length - filteredBooks.length}권</p>
                <button onClick={retrieveBook}>전체 반납</button>
            </div>

        </div>
    )
}

export default BookManager;