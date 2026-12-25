
function StudentCard(props) {

    return (
        < div >
            <p>{props.student.name}</p>
            <p>점수 {props.student.score}점</p>
            <p>{props.student.score >= 70 ? '합격 🟢' : '불합격 🔴'}</p>
            <button onClick={props.decreaceScore}>- 5점</button><button onClick={props.increaceScore}>+ 5점</button>
        </div >
    )

}

export default StudentCard;