function Employee(props) {
    console.log(props);
    return (
        <>
            <h3> Name: {props.name}</h3>
        </>
    )
}
export default Employee;