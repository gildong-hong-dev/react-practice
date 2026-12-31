function Header() {
  const blogTitle = 'My blog';
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container-fluid">
        <div className="navbar-brand px-3">
          {blogTitle}
        </div>
        <div className="text-white">
          홍길동 | 개발 연습
        </div>
      </div>
    </nav>

  );
}

export default Header;
