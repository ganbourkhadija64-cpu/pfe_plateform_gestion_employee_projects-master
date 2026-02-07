import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './style.css'
import Employeepage from './Employeepage';
import { Form, Button } from "react-bootstrap"
function Demande() {


	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [demande, setDemande] = useState('');

  
	const handleSubmit = (event) => {
	  event.preventDefault();
  
	  // Create an object with the form data
	  const formData = {
		name,
		email,
		demande
	  };
  
	  // Send the form data to the server
	  axios.post('http://localhost:8081/createCon', formData)
		.then((response) => {
		  console.log(response.data);
		  alert('sent successfully')
		  // Clear the form fields after successful submission
		  setName('');
		  setEmail('');
		  setDemande('');
		 
		})
		.catch((error) => {
		  console.log(error);
		});
	};
  return (
    <div>
       		<Form  onSubmit={handleSubmit}>

				<Form.Group style={{paddingBottom:"10px"}}>
					<Form.Control type="text" class="form-control" id="inputName" placeholder='Entrer votre nom' autoComplete='off' onChange={(e) => setName(e.target.value)}
					 name='name'/>
				</Form.Group>	


       	 <Form.Group style={{paddingBottom:"10px"}}>
  		<Form.Control type="text" class="form-control" id="inputEmail" placeholder='Entrer votre email' autoComplete='off' onChange={(e) => setEmail(e.target.value)}
   		name='email'/>
	</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
				<textarea type="text" class="form-control" id="inputDesc4" placeholder='Enter votre demande ' autoComplete='off' onChange={(e) => setDemande(e.target.value)}
					name='demande'/>
				</Form.Group>
			
				<Button variant="success" style={{width:"120px" , marginLeft:"320px"}} type="submit" block>
               Envoyer
            </Button>
				
			</Form>
    </div>
  )
}

export default Demande