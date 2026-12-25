import { useState } from 'react';
import StudentCard from './StudentCard';

function StudentList() {
    const [students, setStudents] = useState([
        { id: 1, name: '김철수', score: 85 },
        { id: 2, name: '이영희', score: 60 },
        { id: 3, name: '박민수', score: 95 },
        { id: 4, name: '최지원', score: 40 }
    ]);

    let studentInfo = students.map(function (student, index) {
        return (
            <StudentCard key={student.id} student={student} increaceScore={() => increaceScore(index)} decreaceScore={() => decreaceScore(index)} />

        )
    })


    function increaceScore(index) {
        if (students[index].score >= 100) return;

        let copy = [...students];

        copy[index] = {
            ...students[index],
            score: students[index].score + 5
        };

        setStudents(copy);
    }

    function decreaceScore(index) {
        if (students[index].score <= 0) return;
        let copy = [...students];

        copy[index] = {
            ...students[index],
            score: students[index].score - 5
        };

        setStudents(copy);
    }

    let passStudents = students.filter(function (student) {
        return student.score >= 70;
    })

    let scoreSum = 0;

    students.forEach(student => {
        scoreSum += student.score;
    });
    // 남은 거  합격자 몇명인지(filter사용) 평균점수 몇점인가 


    return (
        <div>
            <p>학생 성적 관리</p>
            <p></p>
            {
                studentInfo
            }
            <p>--------------------------</p>
            <p>전체 학생 {students.length}명</p>
            <p>합격자 {passStudents.length}명</p>
            <p>평균 점수 {scoreSum / students.length}점</p>

        </div>

    )

}
export default StudentList;