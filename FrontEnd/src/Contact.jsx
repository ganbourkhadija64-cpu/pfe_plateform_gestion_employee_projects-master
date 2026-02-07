import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './style.css'
import { Form, Button } from "react-bootstrap"
function contact() {



	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
  const [sujet, setSujet] = useState('');
	const [message, setMessage] = useState('');

  
	const handleSubmit = (event) => {
	  event.preventDefault();
  
	  // Create an object with the form data
	  const formData = {
		name,
		email,
    sujet,
		message
	  };
  
	  // Send the form data to the server
	  axios.post('http://localhost:8081/createContact', formData)
		.then((response) => {
		  console.log(response.data);
		  alert('sent successfully')
		  // Clear the form fields after successful submission
		  setName('');
		  setEmail('');
		  setSujet('');
      setMessage('');
		 
		})
		.catch((error) => {
		  console.log(error);
		});
	};


  return (
    <div>
<Form  onSubmit={handleSubmit}>

				
		
				
<Form.Group style={{paddingBottom:"10px"}}>
  <Form.Control type="text" class="form-control" id="inputName" placeholder='Entrer votre nom' autoComplete='off'onChange={(e) => setName(e.target.value)}
   name='name' required/>
</Form.Group>	

<Form.Group style={{paddingBottom:"10px"}}>
  <Form.Control type="text" class="form-control" id="inputEmail" placeholder='Entrer votre email' autoComplete='off'onChange={(e) => setEmail(e.target.value)}
   name='email' required/>
</Form.Group>

<Form.Group style={{paddingBottom:"10px"}}>
  <Form.Control type="text" class="form-control" id="inputSujet" placeholder='Entrer le sujet du message' autoComplete='off'onChange={(e) => setSujet(e.target.value)}
   name='sujet' required/>
</Form.Group>

<Form.Group style={{paddingBottom:"10px"}}>
  
<textarea type="text" class="form-control" id="inputMsg4" placeholder='Enter votre message ' autoComplete='off' onChange={(e) => setMessage(e.target.value)}
  name='message' required/>
</Form.Group>

<Button variant="success" style={{width:"120px" , marginLeft:"320px"}} type="submit" block>
       Envoyer
    </Button>

</Form>
    </div>
  )
}

export default contact