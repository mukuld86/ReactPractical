import { useState } from 'react'
function MyCounter() {
    const [student, setStudent] = useState({
        name: "Mukul",
        age: 24,
        city: "Meerut"
    });

    const [employee, setEmployee] = useState({
        name: "Mukul",
        salary: 45000,
        department: "IT"
    });

    function changeCity() {
        setStudent({
            ...student,
            city: "Daurala"
        });
    }
    function increaseSalary() {
        setEmployee({
            ...employee,
            salary: employee.salary + 5000
        });
    }
    return (
        <>
            <div> <h2>Student</h2>
                <h3>Name: {student.name}</h3><br/>
                <h3>Age: {student.age}</h3><br />
                <h3>City: {student.city}</h3><br/>
                <button onClick={changeCity}>Change</button>
            </div>
            <div> <h2>Employee</h2>
                <h3>Name: {employee.name}</h3><br />
                <h3>Salary: {employee.salary}</h3><br />
                <h3>Department: {employee.department}</h3><br />
                <button onClick={increaseSalary }>Increase Salary</button>
            </div>
        </>
    )
}
export default MyCounter;