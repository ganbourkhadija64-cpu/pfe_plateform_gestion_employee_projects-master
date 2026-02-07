import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Form, Button } from "react-bootstrap"
function AddAdmins() {
	


	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [tel, setTel] = useState('');
	const [salary, setSalary] = useState('');
	const [address, setAddress] = useState('');
	const [description, setDescription] = useState('');
	const [role, setRole] = useState('');
	const [specialite, setSpecialite] = useState('');
	const [date, setDate] = useState('');
	const navigate = useNavigate()

	const handleSubmit = (event) => {
		event.preventDefault();

		const formData = {
			name,
			email,
			password,
			tel,
			salary,
			address,
			description,
			role,
			specialite,
			date
		  };
		  axios.post('http://localhost:8081/createA', formData)
		  .then((response) => {
			window.location.reload(true);
			console.log(response.data);
			alert('inserted successfully')
			
			// Clear the form fields after successful submission
			setName('');
			setEmail('');
			setPassword('');
			setTel('');
			setSalary('');
			setAddress('');
			setDescription('');
			setRole('');
			setSpecialite('');
			setDate('');
		  })
		  .catch((error) => {
			console.log(error);
		  });
		}



	return (

		<div>
			
			<Form onSubmit={handleSubmit} >
			<Form.Group style={{paddingBottom:"10px"}}>
			
					
					<Form.Control type="text" class="form-control" id="inputName" placeholder='Enter Name' autoComplete='off' onChange={(e) => setName(e.target.value)}
					name='name'/>
				
				</Form.Group>
				

				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="email" class="form-control" id="inputEmail4" placeholder='Enter Email' autoComplete='off' onChange={(e) => setEmail(e.target.value)}
					name='email'/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>

					<Form.Control type="password" class="form-control" id="inputPassword4" placeholder='Enter Password' onChange={(e) => setPassword(e.target.value)}
					name='password'/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					<Form.Control type="text" class="form-control" id="inputTel4" placeholder='Enter le numéro du téléphone' autoComplete='off' onChange={(e) => setTel(e.target.value)}
					name='tel'/>
				</Form.Group>	

				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="text" class="form-control" id="inputSalary" placeholder="Enter Salary" autoComplete='off' onChange={(e) => setSalary(e.target.value)}
					name='salary'/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="text" class="form-control" id="inputAddress" placeholder="Enter Address" autoComplete='off' onChange={(e) => setAddress(e.target.value)}
					name='address'/>
				</Form.Group>
				
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="text" class="form-control" id="inputDesc4" placeholder='Enter Description' autoComplete='off' onChange={(e) => setDescription(e.target.value)}
					name='description'/>
				</Form.Group>
				
				
				
				<Form.Group style={{paddingBottom:"10px"}}>

					<Form.Control type="text" class="form-control" id="inputRole" placeholder="enter role" autoComplete='off' onChange={(e) => setRole(e.target.value)} value='Admin'
					name='role'/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="text" class="form-control" id="inputSpecialte4" placeholder='Enter Spécialté' autoComplete='off' onChange={(e) => setSpecialite(e.target.value)}
					name='specialite'/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="date" class="form-control" id="inputDate" placeholder="Enter date de debut d'emploi" autoComplete='off' onChange={(e) => setDate(e.target.value)}
					name='date'/>
				</Form.Group>

				<Button variant="success" style={{width:"120px" , marginLeft:"320px"}} type="submit">
               Ajouter
            </Button>
				
			</Form>
		</div>


	)
}

export default AddAdmins