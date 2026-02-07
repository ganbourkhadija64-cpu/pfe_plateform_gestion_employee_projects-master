import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Detailemployees.css'; // Import the CSS file for styling
import { PersonFill, EnvelopeFill, PhoneFill, BriefcaseFill, GeoAltFill, CurrencyDollar, PencilFill } from 'react-bootstrap-icons';
import { Link } from 'react-router-dom';
function Detailemployees() {
  const {id} = useParams();
  const navigate = useNavigate()
  const [employee, setEmployee] = useState([])

  useEffect(()=> {
    axios.get(`http://localhost:8081/detailemployees/${id}`)
    .then(res => {
     
        setEmployee(res.data.Result)
    })
    .catch(err => console.log(err));
  }, [])


  return (
    <>
     <h4 style={{textAlign:'center' , marginTop:'1%' ,color:'#a2a8d3'}}>les informations de {employee.role} {employee.name}</h4>
    <div className="employee-detail-container">
      <div className="employee-card">
        
        <div className="employee-body">
        <div className="employee-item" >
  <span className="item-label"><PersonFill /></span>
  <span className="item-value">{employee.name}</span>
</div>
<div className="employee-item" >
  <span className="item-label"><EnvelopeFill /></span>
  <span className="item-value">{employee.email}</span>
</div>
<div className="employee-item" >
  <span className="item-label"><PhoneFill /></span>
  <span className="item-value">{employee.tel}</span>
</div>
<div className="employee-item" >
  <span className="item-label"><BriefcaseFill /></span>
  <span className="item-value">{employee.specialite}</span>
</div>
<div className="employee-item" >
  <span className="item-label"><GeoAltFill /></span>
  <span className="item-value">{employee.address}</span>
</div>
<div className="employee-item" >
  <span className="item-label"><CurrencyDollar /></span>
  <span className="item-value">{employee.salary}</span>
</div>
<div className="employee-item" >
<span className="item-label"><PencilFill /></span>
<p className="item-value">{employee.description}
            </p>
          </div>
</div>


      </div>
 </div>
    <Link to={'/EmployeeCard'}>   <button class="button" role="button">back</button></Link>
    <Link to={`/EditEmployee/`+employee.id}><button class="button2" role="button">Modifier</button></Link>
   </>    
  );
}

export default Detailemployees;
