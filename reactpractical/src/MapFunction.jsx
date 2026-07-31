function MapFunction() {
    const employees = [
        { id: 1, name:"Mukul", department:"IT" },
        { id: 2, name: "Ritik", department: "Sales" },
        { id: 3, name: "Varun", department: "Civil" },
    ]
    return (
        <>
            {employees.map(employee => (
                <div key={employee.id }>
                    <h2>Id: {employee.id}</h2>
                    <h2>Name: {employee.name}</h2>
                    <h2>Department: {employee.department}</h2>
                </div>
            ))}
        </>
    )
}
export default MapFunction;