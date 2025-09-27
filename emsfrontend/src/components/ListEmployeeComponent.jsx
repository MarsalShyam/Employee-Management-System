import React,{useState,useEffect} from 'react'
import { ListEmployees } from '../services/EmployeeService'
import { useNavigate } from 'react-router-dom'
import EmployeeComponent from './EmployeeComponent';

const ListEmployeeComponent = () => {
  const navigator=useNavigate();

    // const dummyData=[
    //     {
    //         id:1,
    //         "firstName":"shyam",
    //         "lastName":"kumar",
    //         "email":"sham@gmail.com"
    //     },
    //     {
    //         id:2,
    //         "firstName":"shyamu",
    //         "lastName":"kumari",
    //         "email":"shamda@gmail.com"
    //     },
    //     {
    //         id:3,
    //         "firstName":"shydaream",
    //         "lastName":"kumraar",
    //         "email":"sham@gdamail.com"
    //     }
    // ]

    const [employees, setEmployees]=useState([])
    useEffect(()=>{
        ListEmployees().then((response)=>{
            setEmployees(response.data);
        }).catch(error=>{console.log(error)})
    },[])
    
    function addNewEmployee(){
      navigator('/add-employee');
    }

    function updateEmployee(id){
      navigator(`/edit-employee/${id}`)
    }

  return (
    <div className='container'>
      <h2 className='text-center'>List of employee</h2>
      
      <button className='btn btn-primary' onClick={addNewEmployee}>Add employee</button>
      
      <table className='table table-striped table-borderd'>
        <thead>
            <tr>
                <th>id</th>
                <th>firstName</th>
                <th>lastName</th>
                <th>email</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            {/* replace the dummyData to employees */}
            {employees.map(employee=>
                <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.firstName}</td>
                    <td>{employee.lastName}</td>
                    <td>{employee.email}</td>
                    <td><button className='btn btn-info' onClick={()=>updateEmployee(employee.id)}>Update</button></td>
                </tr>
            )}
            
        </tbody>
      </table>
    </div>
  )
}

export default ListEmployeeComponent
