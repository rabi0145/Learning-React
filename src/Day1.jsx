const StudentInfo = () => {
    const name = "Rabi";
    const course = "Bsc. CSIT";
    const currentTime = new Date().toDateString();
    return(
        <div>
            <h1>Student Information</h1>
            <p>Name: {name} </p>
            <p>Course: {course} </p>
            <p>Date: {currentTime} </p>
        </div>
    )
}

export default StudentInfo;