import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './Detailemployees.css'; // Import the CSS file for styling
import { PersonFill, EnvelopeFill, PhoneFill, BriefcaseFill, GeoAltFill, CurrencyDollar, PencilFill } from 'react-bootstrap-icons';
import { Link } from 'react-router-dom';
function Detailadmins() {
  const {id} = useParams();
  const navigate = useNavigate()
  const [admin, setAdmin] = useState([])

  useEffect(()=> {
    axios.get(`http://localhost:8081/detailadmins/${id}`)
    .then(res => {
     
        setAdmin(res.data.Result)
    })
    .catch(err => console.log(err));
  }, [])


  return (
    <>
         <h4 style={{textAlign:'center' , marginTop:'1%' ,color:'#a2a8d3'}}>les informations de l'{admin.role} {admin.name}</h4>
    <div className="employee-detail-container">
      <div className="employee-card">
        
        <div className="employee-body">
        <div className="employee-item" >
  <span className="item-label"><PersonFill /></span>
  <span className="item-value">{admin.name}</span>
</div>
<div className="employee-item" >
  <span className="item-label"><EnvelopeFill /></span>
  <span className="item-value">{admin.email}</span>
</div>
<div className="employee-item" >
  <span className="item-label"><PhoneFill /></span>
  <span className="item-value">{admin.tel}</span>
</div>
<div className="employee-item" >
  <span className="item-label"><BriefcaseFill /></span>
  <span className="item-value">{admin.specialite}</span>
</div>
<div className="employee-item" >
  <span className="item-label"><GeoAltFill /></span>
  <span className="item-value">{admin.address}</span>
</div>
<div className="employee-item" >
  <span className="item-label"><CurrencyDollar /></span>
  <span className="item-value">{admin.salary} DHs</span>
</div>
<div className="employee-item" >
<span className="item-label"><PencilFill /></span>
<p className="item-value">{admin.description}
            </p>
          </div>
</div>


      </div>
 </div>
 <Link to={'/AdminCard'}>   <button class="button" role="button">back</button></Link>
<Link to={`/adminedit/`+admin.id}><button class="button2" role="button">Modifier</button></Link>
   
    </>
  );
}

export default Detailadmins;

