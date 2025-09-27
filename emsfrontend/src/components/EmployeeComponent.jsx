import React, { useState,useEffect } from 'react'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService';
import { Navigate, useNavigate,useParams } from 'react-router-dom';

const EmployeeComponent = () => {

  const {id}=useParams();

  const navigator = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const handleFirstName = (e) => setFirstName(e.target.value);
  const handleLastName = (e) => {
    setLastName(e.target.value);
  }
  const handleEmail = (e) => setEmail(e.target.value);

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: ''
  })

  function saveOrUpdateEmployee(e) {
    e.preventDefault();
    if (validateForm()) {

      const employee = { firstName, lastName, email }
      console.log(employee);
      
      if(id){
        updateEmployee(id,employee).then((response)=>{
          console.log(response.data);
          navigator('/employee')
        }).catch(error=>{console.error(error)})
      }else{
        createEmployee(employee).then((response) => {
        console.log(response.data);
        navigator('/employee');
      }).catch(error=>{console.error(error)})
      }
    }

  }

  function validateForm() {
    let valid = true;
    const errorsCopy = { ...errors }
    if (firstName.trim()) {
      errorsCopy.firstName = '';
    } else {
      errorsCopy.firstName = 'first name is requierd';
      valid = false;
    }
    if (lastName.trim()) {
      errorsCopy.lastName = '';
    } else {
      errorsCopy.lastName = 'last name is requierd';
      valid = false;
    }
    if (email.trim()) {
      errorsCopy.email = '';
    } else {
      errorsCopy.email = 'Email is required';
    }
    setErrors(errorsCopy);
    return valid;
  }

  function pageTitle(){
    if(id){
      return <h2>Update Employee</h2>
    }else{
      return <h2>Add Employee</h2>
    }
  }

  useEffect(()=>{
    if(id){
      getEmployee(id).then((response)=>{
        setFirstName(response.data.firstName);
        setLastName(response.data.lastName);
        setEmail(response.data.email);
      }).catch(error=>{
        console.error(error);
      })
    }
  },[id])

  return (
    <div className='container'>
      <div className='row'>
        <div className='card col-md-6 offset-md-3'>
          {
            pageTitle()
          }
          <div className='card-body'>
            <form>
              <div class="form-group mb-2">
                <label className='form-lable'>First Name: </label>
                {/* <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com"> */}
                <input
                  type='text'
                  placeholder='Enter the first name'
                  name='firstName'
                  value={firstName}
                  className={`form-control ${errors.firstName?'is-invalid':''}`}
                  onChange={handleFirstName}
                ></input>
                {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
              </div>
              <div class="form-group mb-2">
                <label className='form-lable'>Last Name: </label>

                <input
                  type='text'
                  placeholder='Enter the last name'
                  name='lastName'
                  value={lastName}
                  className={`form-control ${errors.lastName?'is-invalid':''}`}
                  onChange={handleLastName}
                ></input>
                {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
              </div>
              <div class="form-group mb-2">
                <label className='form-lable'>Email : </label>

                <input
                  type='text'
                  placeholder='Enter the email addr'
                  name='email'
                  value={email}
                  className={`form-control ${errors.email?'is-invalid':''}`}
                  onChange={handleEmail}
                ></input>
                {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
              </div>
              <button className='btn btn-success' onClick={saveOrUpdateEmployee}>submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmployeeComponent
