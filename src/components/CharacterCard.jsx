function CharacterCard(props) {
    function getCharacterStatus(hp) {
        if (hp >= 51) {
            return ' 🟢 정상';

        } else if (hp <= 50 && hp > 0) {
            return ' 🟡 위험';

        } else return ' 🔴 사망'
    }


    return (
        <div>
            <p>이름 : {props.character.name}</p>
            <p>레벨 : {props.character.level}</p>
            <p>체력 : {props.character.hp} / {props.character.maxHp}</p>
            <p>경험치 : {props.character.exp} / 100</p>
            <p>상태 :{getCharacterStatus(props.character.hp)}</p>
            <p></p>
            <button disabled={props.character.hp <= 0} onClick={props.takeDamage}>피해 -20</button>
            <button disabled={props.character.hp >= props.character.maxHp} onClick={props.healCharacter}>회복 +10</button>
            <button disabled={props.character.hp === 0} onClick={props.gainExp}>사냥</button>
            <button onClick={props.toggleCharacterDetail}>상세보기</button>
            <p></p>
            <p>-----------------------------------------------------------</p>
        </div>
    )

}
export default CharacterCard;