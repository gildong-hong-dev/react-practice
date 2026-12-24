import { useState } from 'react';

function LikeButton() {
  let [likeCount, setLikeCount] = useState(0);

  function likeCnting() {
    let copy = likeCount;
    setLikeCount(copy + 1);
  }

  return (
    <div>
      <p onClick={likeCnting}>👍 {likeCount}</p>
    </div>
  );
}

export default LikeButton;
