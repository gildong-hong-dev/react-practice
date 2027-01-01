import { useState } from "react";
import CourseCard from './CourseCard'
const initialCourses = [
    {
        id: 101,
        title: 'JavaScript 기초',
        instructor: '김철수',
        total: 20,
        completed: 15
    },
    {
        id: 205,
        title: 'React 입문',
        instructor: '이영희',
        total: 30,
        completed: 10
    },
    {
        id: 307,
        title: 'Node.js 실전',
        instructor: '박민수',
        total: 25,
        completed: 25
    },
    {
        id: 412,
        title: 'MySQL 기초',
        instructor: '최지원',
        total: 15,
        completed: 0
    }
];

function CourseManager() {

    const [courses, setCourses] = useState(initialCourses);
    const [filterInit, setFilterInit] = useState('');
    const [courseId, setCourseId] = useState(null);
    const [filterType, setFilterType] = useState('all');

    // 이건 기억이 안나서 찾아봄  우리는 e.target.value인 filterInit를 courses의 title에서 포함되어 있는지 filter를 걸어볼거다
    // .trim().toLowerCase() 이건 찾아봤음 대소문자 구분이 없다해야 해서 이건 설명 필요
    const filtercourses = courses.filter(function (course) {
        const matchesSearch = course.title.trim().toLowerCase().includes(filterInit.trim().toLowerCase());

        let matchesStatus = true;

        if (filterType === 'progress') {
            matchesStatus = course.completed > 0 && course.completed < course.total;
        } else if (filterType === 'completed') {
            matchesStatus = course.completed === course.total;
        }

        return matchesSearch && matchesStatus;
    })


    // 완료된 배열 필터
    const isCompleted = courses.filter(function (course) {
        return course.total === course.completed;
    })


    function allCourses() {
        setFilterType('all');
    }

    function progressCourses() {
        setFilterType('progress');
    }

    function completeCourses() {
        setFilterType('completed');
    }



    // 
    function filterText(value) {
        setFilterInit(value);
    }


    // 진행도 +1
    function increaseCourse(targetId) {
        const copy = courses.map(function (course) {
            if (course.id !== targetId) return course;
            if (course.completed < course.total)
                return {
                    ...course,
                    completed: course.completed + 1
                };
            else return course;
        })
        setCourses(copy);
    }
    // 진행도 -1
    function decreaseCourse(targetId) {
        const copy = courses.map(function (course) {
            if (course.id !== targetId) return course;
            if (course.completed > 0)
                return {
                    ...course,
                    completed: course.completed - 1
                };
            else return course;
        })
        setCourses(copy);
    }

    // 상세보기 state에 id 저장해서 넘겨주기
    function courseDetail(targetId) {
        if (courseId === targetId) return setCourseId(null);
        setCourseId(targetId);
    }

    const selectedCourse = courses.find(function (course) {
        return course.id === courseId;
    })

    // 진도율에 따른 텍스트
    function progressText(totalPer) {
        if (totalPer === 0) {
            return '⚪ 미수강';
        } else if (totalPer === 100) {
            return '🟢 수강 완료';
        } else return '🟡 수강 중'

    }


    //전체 진도율 
    let sumTotal = 0;
    let sumCompleted = 0;


    courses.forEach(course => {
        sumTotal += course.total;
        sumCompleted += course.completed;
    });

    let totalProgress = sumCompleted / sumTotal * 100;

    // 전체 초기화
    function CompletedReset() {
        const CompletedReset = courses.map(function (course) {
            return {
                ...course,
                completed: 0
            };
        })
        setCourses(CompletedReset);
    }




    return (
        <div>
            <div>
                <p>온라인 강의 관리</p>
                <p>
                    <button>강의 제목 검색</button>
                    <input value={filterInit} type="text" onChange={(e) => filterText(e.target.value)} />
                </p>

                <p>
                    <button onClick={allCourses}>전체</button>
                    <button onClick={progressCourses}>수강 중</button>
                    <button onClick={completeCourses}>수강 완료</button>
                </p>
                <p>---------------------------------------</p>
            </div>

            {filtercourses.length != 0 ? <CourseCard filtercourses={filtercourses} progressText={progressText}
                increaseCourse={increaseCourse} decreaseCourse={decreaseCourse} courseDetail={courseDetail}
            /> : '검색 결과가 없습니다.'}

            <div>
                <p>전체 강의 {courses.length}개</p>
                <p>수강 완료 {isCompleted.length}개</p>
                <p>전체 진도율 {totalProgress.toFixed()}%</p>
                <button onClick={CompletedReset}>전체 수강 기록 초기화</button>
            </div>

            {selectedCourse ? (
                <div>
                    <p>강의명 : {selectedCourse.title}</p>
                    <p>강사명 : {selectedCourse.instructor}</p>
                    <p>남은 강의 : {selectedCourse.total - selectedCourse.completed}개</p>
                    <p>진행률 : {(selectedCourse.completed / selectedCourse.total * 100).toFixed()}%</p>
                    <button onClick={() => courseDetail(selectedCourse.id)}>닫기</button>
                </div>
            ) : null}
        </div>
    )

}

export default CourseManager;


/* const copy = courses.map(function (course) {
            if (course.id === targetId)
                return (
                    <div key={course.id}>
                      
                    </div>
                )
        })
        return copy;*/