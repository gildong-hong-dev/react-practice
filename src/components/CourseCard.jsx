function CourseCard(props) {
    const card = props.filtercourses.map(function (course) {
        const totalPer = course.completed / course.total * 100;
        const statusText = props.progressText(totalPer);
        return (
            <div key={course.id}>
                <p>{course.title}</p>
                <p>강사 {course.instructor}</p>
                <p>진행도 {course.completed} / {course.total} ({totalPer.toFixed()}%)</p>
                <p>{statusText}</p>

                <button disabled={course.completed <= 0} onClick={() => props.decreaseCourse(course.id)}>이전 강의</button>
                <button disabled={course.completed >= course.total} onClick={() => props.increaseCourse(course.id)}>다음 강의</button>
                <button onClick={() => props.courseDetail(course.id)}>상세보기</button>
                <p>----------------------------------------</p>
            </div>
        )
    })
    return card;
}

export default CourseCard;