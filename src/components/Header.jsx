function Header() {
  let blogTitle = 'My blog';
  return (
    <div className='black-nav'>
      <p style={{ color: 'green', fontSize: '24px' }}>{blogTitle}</p>
    </div>
  );
}

export default Header;
