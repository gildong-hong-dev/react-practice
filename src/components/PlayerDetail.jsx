function PlayerDetail(props) {
    console.log(props.player)
    return (
        <div>
            <p>선택한 캐릭터</p>
            <p>이름 : {props.player.name}</p>
            <p>체력 : {props.player.hp} / {props.player.maxHp}</p>
            <button disabled={props.player.hp === props.player.maxHp} onClick={props.healPlayer}>체력 회복 20+</button>
            <button onClick={props.closeDetail}>닫기</button>
        </div>
    );

}

export default PlayerDetail;