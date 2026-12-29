import { useState } from "react";
import CharacterCard from './CharacterCard'
import CharacterDetail from './CharacterDetail';

const initialCharacters = [
    {
        id: 101,
        name: '전사',
        level: 1,
        hp: 80,
        maxHp: 100,
        exp: 0
    },
    {
        id: 205,
        name: '마법사',
        level: 3,
        hp: 40,
        maxHp: 80,
        exp: 60
    },
    {
        id: 307,
        name: '궁수',
        level: 2,
        hp: 0,
        maxHp: 120,
        exp: 30
    }
];


function CharacterManager() {

    const [characters, setCharacters] = useState(initialCharacters);
    const [selectedId, setSelectedId] = useState(null);

    const characterList = characters.map(function (character) {
        return (
            <CharacterCard
                key={character.id}
                character={character}
                takeDamage={() => takeDamage(character.id)}
                healCharacter={() => healCharacter(character.id)}
                gainExp={() => gainExp(character.id)}
                toggleCharacterDetail={() => toggleCharacterDetail(character.id)} />

        )

    })

    function resetCharacters() {
        setCharacters(initialCharacters);
    }

    function takeDamage(targetID) {
        const copy = characters.map(function (character) {
            if (character.id === targetID) {
                return {
                    ...character,
                    hp: Math.max(0, character.hp - 20)
                };
            }
            return character;
        })

        setCharacters(copy);
    }

    function healCharacter(targetID) {
        const copy = characters.map(function (character) {

            if (character.id === targetID) {
                return {
                    ...character,
                    hp: Math.min(character.maxHp, character.hp + 10)
                };
            }
            return character;
        })
        setCharacters(copy);
    }

    function healAllCharacters() {
        const copy = characters.map(function (character) {
            return {
                ...character,
                hp: character.maxHp
            };
        })
        setCharacters(copy);
    }

    // 생각을 해봅시다 일단 exp가 버튼을 누르면 30씩 더해지겠죠? 그러면 100이상이 되는떄가 있을거임 
    // 그럴때 100을 뺀 나머지 값을 넣어주고 그러고 level을 하나 올려주면 됨 
    // 그니까 30을 더했음 다음 if에서 100이 넘었나 확인을 하고 넘었으면 조치를 한다.

    function gainExp(targetID) {
        const copy = characters.map(function (character) {

            // 1. 대상이 아니면 기존 객체 반환
            if (character.id !== targetID) {
                return character;
            }
            // 2. 경험치 30 증가한 값 계산
            const newExp = character.exp + 30;

            // 3. 증가한 경험치로 레벨업 여부 판단
            if (newExp >= 100) {
                // 레벨업한 객체 반환
                return {
                    ...character,
                    level: character.level + 1,
                    exp: newExp - 100
                }
            }

            // 4. 레벨업하지 않은 객체 반환
            return {
                ...character,
                exp: newExp
            };

        });

        setCharacters(copy);
    }



    const deadCharacters = characters.filter(function (character) {
        return character.hp === 0;
    })


    const selectedCharacter = characters.find(function (character) {
        return selectedId === character.id;

    });

    function toggleCharacterDetail(targetID) {
        if (selectedId === targetID)
            setSelectedId(null);
        else setSelectedId(targetID);
    }

    return (
        <div>
            <p>캐릭터 관리</p>
            <p></p>
            {
                characterList
            }
            <p>전체 캐릭터 {characters.length}명</p>
            <p>생존 캐릭터 {characters.length - deadCharacters.length}명</p>
            <p>사망 캐릭터 {deadCharacters.length}명</p>
            <button onClick={healAllCharacters}>전체 회복</button>
            <button onClick={resetCharacters}>초기화</button>
            <p></p>
            <p>-----------------------------------------------------------</p>
            {selectedCharacter ? <CharacterDetail
                selectedCharacter={selectedCharacter}
                onClose={() => toggleCharacterDetail(selectedCharacter.id)} /> : null}
        </div>
    )
}
export default CharacterManager;
