import Header from './components/Header.jsx';
import BlogPosts from './components/BlogPosts.jsx';
import Footer from './components/Footer.jsx';
import LikeButton from './components/LikeButton.jsx';
import QuantityControl from './components/QuantityControl.jsx';
import ProductDetail from './components/ProductDetail.jsx';
import PasswordInput from './components/PasswordInput.jsx';
import ShoppingCart from './components/ShoppingCart.jsx';
import MovieTicket from './components/MovieTicket.jsx';
import StudentList from './components/StudentList.jsx';
import Inventory from './components/Inventory.jsx';
import PlayerList from './components/PlayerList.jsx';
import './App.css';
import MovieWishlist from './components/MovieWishlist.jsx';
import CharacterManager from './components/CharacterManager.jsx';
import ProductManager from './components/ProductManager.jsx';
import BookManager from './components/BookManager.jsx'
import FaqList from './components/FaqList.jsx';
import Sidebar from './components/Sidebar.jsx'
import CourseManager from './components/CourseManager.jsx';
import { useState } from 'react';


const menus = [
  {
    id: 1,
    name: '블로그',
    component: BlogPosts
  },
  {
    id: 2,
    name: '상품 관리',
    component: ProductManager
  },
  {
    id: 3,
    name: '도서 관리',
    component: BookManager
  },
  {
    id: 4,
    name: '좋아요',
    component: LikeButton
  },
  {
    id: 5,
    name: '수량 조절',
    component: QuantityControl
  },
  {
    id: 6,
    name: '상품 상세',
    component: ProductDetail
  },
  {
    id: 7,
    name: '비밀번호',
    component: PasswordInput
  },
  {
    id: 8,
    name: '장바구니',
    component: ShoppingCart
  },
  {
    id: 9,
    name: '영화 예매',
    component: MovieTicket
  },
  {
    id: 10,
    name: '학생 관리',
    component: StudentList
  },
  {
    id: 11,
    name: '재고 관리',
    component: Inventory
  },
  {
    id: 12,
    name: '플레이어 관리',
    component: PlayerList
  },
  {
    id: 13,
    name: '영화 찜하기',
    component: MovieWishlist
  },
  {
    id: 14,
    name: '캐릭터 관리',
    component: CharacterManager
  },
  {
    id: 15,
    name: 'FAQ',
    component: FaqList
  },
  {
    id: 16,
    name: '온라인 강의 관리',
    component: CourseManager
  }
];

function App() {
  const [selectedId, setSelectedId] = useState(menus[0].id);

  const selectedMenu = menus.find(function (menu) {
    return selectedId === menu.id
  })

  const SelectedComponent = selectedMenu.component;


  function clickMenuId(id) {
    setSelectedId(id);
  }

  return (
    <div className='App'>
      <Header />

      <div className='container-fluid'>
        <div className='row'>
          <div className='col-md-3'>
            <Sidebar menus={menus} selectedId={selectedId} clickMenuId={clickMenuId} />
          </div>

          <div className='col-md-9'>
            <p>현재 선택한 메뉴 : {selectedMenu.name}</p>
            <SelectedComponent />
            <Footer />
          </div>
        </div>
      </div>



    </div>
  );
}

export default App;
