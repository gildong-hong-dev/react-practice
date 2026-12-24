import { useState } from 'react';

function PasswordInput() {
  let [isVision, setIsVision] = useState(false);

  function passwordVision() {
    setIsVision(!isVision);
  }

  return (
    <div>
      <p>비밀번호</p>
      <input type={isVision ? "text" : "password"} /> <button onClick={passwordVision}>{isVision ? '[비밀번호 숨기기]' : '[비밀번호 보기]'}</button>
      {isVision ? <p>⚠ 비밀번호가 표시되고 있습니다.</p> : ''}
    </div>
  )
}

export default PasswordInput;
