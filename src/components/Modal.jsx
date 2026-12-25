function Modal(props) {

  //console.log(props.posts)

  return (
    <div className='modal' style={{ background: 'skyblue' }}>
      <h4>{props.post.title}</h4>
      <p>{props.post.author}</p>
      <p>{props.post.date}</p>
      <p>{props.post.like}</p>
      <button onClick={props.changeTitle}>글수정</button>
      <button onClick={props.modalControl}>닫기</button>
    </div>
  );

}

export default Modal;
