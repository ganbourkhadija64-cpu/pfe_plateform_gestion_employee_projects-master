import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import './Detailemployees.css'; // Import the CSS file for styling
import { Form, Button } from "react-bootstrap"
const EditEmployee = () => {
  const [employee, setEmployee] = useState({
		name: '',
    tel:'',
		email: '',
		address: '',
		salary: '',
    date:'',
    description:'',
    role:'',
    specialite:'',
    id_project:''
	})
	  
  const {id} = useParams();
  const navigate = useNavigate()
  useEffect(()=> {
    axios.get(`http://localhost:8081/detailemployees/${id}`)
    .then(res => {
     
      setEmployee(res.data.Result)
        })
    .catch(err => console.log(err));
  }, [])


  const handleSubmit = (event) => {
		event.preventDefault();
		axios.put('http://localhost:8081/update/'+id, employee)
		.then(res => {
			if(res.data.Status === "Success") {
				navigate('/employee')
			}
		})
		.catch(err => console.log(err));
	}
  return (
    <div>
      <h4 style={{textAlign:'center' , marginTop:'1%' ,color:'#a2a8d3'}}>Modifier les informations de {employee.role} {employee.name}</h4>
      <Form onSubmit={handleSubmit} style={{width:'50%', marginLeft:'25%' , marginTop:'2%' ,borderRadius:'2%', boxShadow:'4px 3px 5px 6px rgba(0, 0, 0, 0.1)'}}>

        <Form.Group style={{padding:"10px"}}>
          <Form.Control style={{width:'90%' , marginLeft:'5%' }}
           
            type="text"
            placeholder="Enter Name"
            autoComplete="off"
            onChange={e => setEmployee({...employee, name: e.target.value})} value={employee.name}
          />
        </Form.Group>

        <Form.Group style={{paddingBottom:"10px"}}>
          
          <Form.Control style={{width:'90%' , marginLeft:'5%'}}
           
            type="text"
            placeholder="Enter Phone"
            autoComplete="off"
            onChange={e => setEmployee({...employee, tel: e.target.value})} value={employee.tel}
          />
        </Form.Group>

        <Form.Group style={{paddingBottom:"10px"}}>
        
          <Form.Control style={{width:'90%' , marginLeft:'5%'}}
           
            type="email"
            placeholder="Enter Email"
            autoComplete="off"
            onChange={e => setEmployee({...employee, email: e.target.value})} value={employee.email}
          />
        </Form.Group>

        <Form.Group style={{paddingBottom:"10px"}}>
        
          <Form.Control style={{width:'90%' , marginLeft:'5%'}}
           
            type="text"
            placeholder="Enter Address"
            autoComplete="off"
            onChange={e => setEmployee({...employee, address: e.target.value})} value={employee.address}
          />
        </Form.Group>

        <Form.Group style={{paddingBottom:"10px"}}>
          
          <Form.Control style={{width:'90%' , marginLeft:'5%'}}
           
            type="text"
            placeholder="Enter Salary"
            autoComplete="off"
            onChange={e => setEmployee({...employee, salary: e.target.value})} value={employee.salary}
          />
        </Form.Group>

        <Form.Group style={{paddingBottom:"10px"}}>
          
          <Form.Control style={{width:'90%' , marginLeft:'5%'}}
           
            type="date"
            placeholder="Enter Date"
            autoComplete="off"
            onChange={e => setEmployee({...employee, date: e.target.value})} value={employee.date}
          />
        </Form.Group>

        <Form.Group style={{paddingBottom:"10px"}}>
        
          <textarea
           style={{width:'90%' , marginLeft:'5%'}}
            type="text"
            placeholder="Enter Description"
            autoComplete="off"
            onChange={e => setEmployee({...employee, description: e.target.value})} value={employee.description}
          />
        </Form.Group>



				<Form.Group controlId="formField1">
  <Form.Select style={{width:'90%' , marginLeft:'5%'}}  onChange={e => setEmployee({...employee, role: e.target.value})} value={employee.role}             placeholder="Enter Role"
            autoComplete="off">
    <option value="employee">employe</option>
    <option value="stagiaire">stagiaire</option>
  </Form.Select>
</Form.Group>
        <Form.Group style={{paddingBottom:"10px" , paddingTop:'10px'}}>
  
          <Form.Control style={{width:'90%' , marginLeft:'5%'}}
           
            type="text"
            placeholder="Enter Specialite"
            autoComplete="off"
            onChange={e => setEmployee({...employee, specialite: e.target.value})} value={employee.specialite}
           
          />
        </Form.Group>
        <Form.Group style={{paddingBottom:"10px" , paddingTop:'10px'}}>
  
  <Form.Control style={{width:'90%' , marginLeft:'5%'}}
   
    type="number"
    placeholder="Entrer le numero de projet"
    autoComplete="off"
    onChange={e => setEmployee({...employee, id_project: e.target.value})} value={employee.id_project}
   
  />
</Form.Group>
       
        <button variant="success" type="submit" className='button3' style={{width:'150px' , right:'29%'}} >
          Modifier
        </button>
        <Link to={'/Employee'} ><button variant="success" type="submit" className='button3' style={{width:'150px' }} >
          go back
        </button></Link>
      </Form>
    </div>
  );
};

export default EditEmployee;
