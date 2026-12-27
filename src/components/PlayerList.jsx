import { useState } from "react";
import PlayerDetail from "./PlayerDetail"

/* 일단 생각을 해봅시다. 
1. 캐릭터 목록은 players 의 name을 받아온다. 때문에 여기에 다가 만들어도 되지만 import 하는 곳에 만들 수 도 있다.
2. 그리고 동적으로 움직이는 공간은 버튼을 누른 후 아래 모달 창이다 해당 공간은 useState의 값에 따라서 해당 내용이 결정된다
3. 그렇기 때문에 펑션 두개를 운용해서 하나는 목록 하나는 모달로 이용해야 맞을듯 싶다. 
4. 근데 일단 다시 생각을 해보면 지금 만든 구상이 그렇게 나쁜건 또 아니긴 해서 목록을 만든다 
    그러면서 온클릭에 uesState 속성을 변경하게끔 한다.
    그런 다음에 속성이 null이 아니라면 보여주면 되는데 (삼항) 이러면서 인자는 넘겨야함 
    map으로 isClick과 id가 동일한거를 찾은 다음에 동일한거를 만든 툴에 넣어줘서 리턴을 줘야하나?
    */

function PlayerList() {
    let [isClick, setIsClick] = useState(null);

    const [players, setPlayers] = useState([
        { id: 101, name: '전사', hp: 70, maxHp: 100 },
        { id: 205, name: '마법사', hp: 40, maxHp: 80 },
        { id: 307, name: '궁수', hp: 90, maxHp: 120 }
    ]);

    const selectedPlayer = players.find(function (player) {
        return player.id === isClick;
    })

    console.log(selectedPlayer);

    const usersButton = players.map(function (player) {

        return (
            <div key={player.id}>
                <button onClick={() => selectedId(player.id)}>{player.name}</button>
            </div>

        )
    })

    function selectedId(id) {
        if (isClick !== id) {
            setIsClick(id);
        } else if (isClick === id) {
            setIsClick(null);
        }
        console.log(isClick);
    }

    function healPlayer() {
        const copy = players.map(function (player) {
            if (player.id === isClick) {
                return {
                    ...player,
                    hp: player.hp + 20
                };
            }
            return player;
        }).map(function (player) {
            if (player.hp > player.maxHp) {
                return {
                    ...player,
                    hp: player.maxHp
                };
            }
            return player
        })
        setPlayers(copy);
    }


    function closeDetail() {
        setIsClick(null);
    }


    return (
        <div>
            <br /><br /><br />
            <p>캐릭터 목록</p>
            {
                usersButton
            }
            <p>---------------------</p>

            {selectedPlayer ? <PlayerDetail player={selectedPlayer} closeDetail={closeDetail} healPlayer={healPlayer} /> : null}


        </div>
    )


}

export default PlayerList;