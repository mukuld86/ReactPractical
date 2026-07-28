function Employee({ name, department, salary, city, experience }) {
    return (
        <>
            <h3> Name: {name}</h3>
            <h3> Department: {department}</h3>
            <h3> Salary: {salary}</h3>
            <h3> City: {city}</h3>
            <h3> Experience: {experience} Years</h3>
            <hr/>
        </>
    )
}
export default Employee;