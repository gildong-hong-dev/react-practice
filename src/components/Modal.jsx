function Modal(props) {
  return (
    <>
      <div className="modal d-block" role="dialog" aria-labelledby="modalTitle">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">

            <div className="modal-header">
              <h4 className="modal-title" id="modalTitle">{props.selectPost.title}</h4>
              <button className="btn-close" aria-label="닫기" onClick={props.closeModal}></button>
            </div>

            <div className="modal-body">
              <p>작성자 : {props.selectPost.author}</p>
              <p>작성일 : {props.selectPost.date}</p>
              <p>좋아요 : {props.selectPost.like}</p>
            </div>

            <div className="modal-footer">
              <button className="btn btn-primary" onClick={props.changeTitle}>글수정</button>
              <button className="btn btn-secondary" onClick={props.closeModal}>닫기</button>
            </div>

          </div>
        </div>
      </div>

      <div className="modal-backdrop show"></div>
    </>

  );
}

export default Modal;
