import { useState } from 'react';

function MovieTicket() {
  const [tickets, setTickets] = useState([
    { id: 1, name: '성인', price: 15000, count: 0 },
    { id: 2, name: '청소년', price: 11000, count: 0 },
    { id: 3, name: '어린이', price: 8000, count: 0 }
  ]);

  let totalCount = 0;
  let totalSum = 0;

  tickets.forEach(ticket => {
    totalCount += ticket.count;
    totalSum += ticket.price * ticket.count;
  });

  let MoviePannel = tickets.map(function (ticket, index) {
    return (
      <div key={ticket.id}>
        <p>{ticket.name}</p>
        <p>{ticket.price}</p>
        <button onClick={() => decreaseCount(index)} >[-]</button>
        <span>{ticket.count}명</span>
        <button disabled={totalCount >= 8} onClick={() => increaseCount(index)}>[+]</button>
      </div>
    )
  })

  function increaseCount(index) {
    let copy = [...tickets];

    copy[index] = {
      ...tickets[index],
      count: tickets[index].count + 1
    };

    setTickets(copy);
  }

  function decreaseCount(index) {
    if (tickets[index].count <= 0) return;
    let copy = [...tickets];

    copy[index] = {
      ...tickets[index],
      count: tickets[index].count - 1
    };

    setTickets(copy);
  }

  function countReset() {
    let copy = tickets.map(function (ticket) {
      return {
        ...ticket,
        count: 0
      }
    })

    setTickets(copy)
  }

  return (
    <div>
      <p>영화관 예매</p>
      {
        MoviePannel
      }
      <div>
        <p>{tickets[0].name}    {tickets[0].count}</p>
        <p>{tickets[1].name}    {tickets[1].count}</p>
        <p>{tickets[2].name}    {tickets[2].count}</p>
      </div>
      <p>-----------------------</p>
      <p>총 관람 인원 {totalCount}명</p>
      <p>총 결제 금액 {totalSum}원</p>
      <button onClick={countReset}>전체 초기화</button><button disabled={totalCount === 0}>예매하기</button>
      <p>{totalCount === 8 ? '⚠ 최대 예매 가능 인원입니다.' : ''}</p>
    </div>
  )
}

export default MovieTicket;
