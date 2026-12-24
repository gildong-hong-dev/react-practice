function Modal(props) {
  //console.log(props)

  return (
    <div className='modal' style={{ background: 'skyblue' }}>
      <h4>{props.posts[0].title}</h4>
      <p>{props.posts[0].author}</p>
      <p>{props.posts[0].date}</p>
      <p>{props.posts[0].like}</p>
      <button onClick={props.changeTitle}>글수정</button>
      <button onClick={props.modalControl}>닫기</button>
    </div>
  );

}

export default Modal;
