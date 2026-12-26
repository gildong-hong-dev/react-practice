function Modal(props) {
  return (
    <div className="modal" style={{ background: 'skyblue' }}>
      <h4>{props.selectPost.title}</h4>
      <p>{props.selectPost.author}</p>
      <p>{props.selectPost.date}</p>
      <p>{props.selectPost.like}</p>
      <button onClick={props.changeTitle}>글수정</button>
      <button onClick={props.closeModal}>닫기</button>
    </div>
  );
}

export default Modal;
