import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Employeepage from './Employeepage';
function EmployeeDetail() {

  const {id} = useParams();
  const navigate = useNavigate()
  const [name, setName] = useState([])
  const [email, setEmail] = useState([])
  const [tel, setTel] = useState([])
  const [role, setRole] = useState([])
  const [specialite, setSpecialite] = useState([])
  const [date, setDate] = useState([])
  const [auth , setAuth] = useState(false)
  const [error, setError]=useState('')
  useEffect(()=> {
      axios.get('http://localhost:8081')
      .then(res => {
        if(res.data.Status==="Success"){
          setAuth(true)
          setName(res.data.name);
          setEmail(res.data.email);
          setTel(res.data.tel);
          setRole(res.data.role);
          setSpecialite(res.data.specialite);
          setDate(res.data.date);
        }
        else{
            setError(res.data.Error);
        }
      })
      .catch(err => console.log(err));
  })

    
  return (
    <div>
        <Employeepage/>
        {/*<div className='d-flex justify-content-center flex-column align-items-center mt-3'>
            <img src={`http://localhost:8081/images/`+employee.image} alt="" className='empImg'/>
            <div className='d-flex align-items-center flex-column mt-5'>
                <h3>Name: {employee.name}</h3>
                <h3>Email: {employee.email}</h3>
                <h3>Salary: {employee.salary}</h3>
            </div>
            <div>
                <button className='btn btn-primary me-2' >Edit</button>
                <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
            </div>
  </div>*/}

<div>
      <div style={{border:'1px black solid ' , height:'100px' , backgroundColor:'#38598b'}}>

      </div>
     < div style={{textAlign:'center' ,border:'1px solid black' , width:'60%' , marginLeft:'280px' ,boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)'}}>
      <div>
      <img src='images/ahmed.jpeg' style={{width:'130px' , height:'130px' , borderRadius:'50%' , marginLeft:'43%', marginTop:'-50px'}}/>
      <i class="bi-camera-fill" style={{position:'absolute',width:'60px', marginLeft:'2.5%' , marginTop:'-2.5%'}}></i>

      </div>
      <h3 style={{padding:'5px'}}>{name}</h3>
      <h5 style={{padding:'5px'}}>{email}</h5>
      <h5 style={{padding:'5px'}}>{tel}</h5>
      <h5 style={{padding:'5px'}}>{role}</h5>
      <h5 style={{padding:'5px'}}>{specialite}</h5>
      <h6 style={{padding:'5px'}}>{date}</h6>
   </div>   
  </div>

    </div>
  )
}

export default EmployeeDetail