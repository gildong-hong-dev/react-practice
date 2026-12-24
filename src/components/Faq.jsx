import { useState } from 'react';

function Faq(props) {
  let [isOpen, setIsOpen] = useState(false);


  function toggleFaq() {
    setIsOpen(!isOpen);
  }

  return (
    <div>
      <p onClick={toggleFaq}>{isOpen ? '▼ ' : '▶'}{props.question}</p>
      <p>{isOpen ? props.answer : ''}</p>
    </div>
  )


}

export default Faq;
