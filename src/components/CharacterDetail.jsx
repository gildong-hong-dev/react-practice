function CharacterDetail(props) {
    return (
        <div>
            <p>선택한 캐릭터 정보</p>
            <p>이름 : {props.selectedCharacter.name}</p>
            <p>레벨 : {props.selectedCharacter.level}</p>
            <p>체력 : {props.selectedCharacter.hp}</p>
            <button onClick={props.onClose}>닫기</button>
        </div>
    )

}

export default CharacterDetail;