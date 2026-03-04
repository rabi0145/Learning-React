let StudentCard = ({name, course, batch}) => {
    return(
        <div>
            <p>Name: {name} </p>
            <p>Course: {course} </p>
            <p>Batch: {batch} </p>
        </div>
    )
}

export default StudentCard;