import Header from './components/Header.jsx';
import BlogPosts from './components/BlogPosts.jsx';
import Faq from './components/Faq.jsx';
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

function App() {
  const faqs = [
    {
      id: 1,
      question: '배송은 얼마나 걸리나요?',
      answer: '평균 2~3일 소요됩니다.'
    },
    {
      id: 2,
      question: '교환 및 환불은 가능한가요?',
      answer: '상품 수령 후 7일 이내 가능합니다.'
    },
    {
      id: 3,
      question: '배송비는 얼마인가요?',
      answer: '배송비는 3,000원입니다.'
    },
    {
      id: 4,
      question: '그래서 고객문의는 어디에서 해야함?',
      answer: '아래 전화번호 있음 ㄱㄱ'

    }
  ];

  return (
    <div className='App'>
      <Header />
      <BlogPosts />
      {
        faqs.map(function (faq) {
          return (
            <Faq key={faq.id} question={faq.question} answer={faq.answer} />
          )
        })
      }
      <Footer />
      <LikeButton />
      <LikeButton />
      <LikeButton />
      <QuantityControl />
      <QuantityControl />
      <QuantityControl />
      <ProductDetail />
      <ProductDetail />
      <PasswordInput />
      <PasswordInput />
      <ShoppingCart />
      <MovieTicket />
      <StudentList />
      <Inventory />
      <PlayerList />
      <MovieWishlist />
      <CharacterManager />
      <ProductManager />
      <BookManager />
    </div>
  );
}

export default App;
