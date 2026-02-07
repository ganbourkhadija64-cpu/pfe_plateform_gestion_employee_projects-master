import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Form, Button } from "react-bootstrap"

function AddEmployee() {
	/*const [data, setData] = useState({
		name: '',
		tel:'',
		email: '',
		password: '',
		address: '',
		salary: '',
		description:'',
		role:'',
		specialite:'',
		image: ''
	})
	const navigate = useNavigate()
*/


	const [name, setName] = useState('');
	const [tel, setTel] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [address, setAddress] = useState('');
	const [salary, setSalary] = useState('');
	const [date, setDate] = useState('');
	const [description, setDescription] = useState('');
	const [role, setRole] = useState('');
	const [specialite, setSpecialite] = useState('');
	const [id_project, setId_project] = useState('');
	const [image, setImage] = useState(null);

	const handleSubmit = (event) => {
		event.preventDefault();
		const formdata = new FormData();
		formdata.append("name", name);
		formdata.append("tel", tel);
		formdata.append("email", email);
		formdata.append("password", password);
		formdata.append("address", address);
		formdata.append("salary", salary);
		formdata.append("date", date);
		formdata.append("description", description);
		formdata.append("role", role);
		formdata.append("specialite", specialite);
		formdata.append("id_project", id_project);
		formdata.append("image", image);
		axios.post('http://localhost:8081/create', formdata)
		.then(res => {
			alert("inserted successfully")
		})
		.catch(err => console.log(err));
	}


	const handleFileInputChange=(event) =>{
		setImage(event.target.files[0]);
	}

	return (
		<div>
			
			<Form action=""  method="post" >
			<Form.Group style={{paddingBottom:"10px"}}>
			
					
					<Form.Control type="text" class="form-control" id="inputName" placeholder='Enter Name' autoComplete='off' onChange={(e) => setName(e.target.value)}
					name='name'/>
				
				</Form.Group>
				
				<Form.Group style={{paddingBottom:"10px"}}>
					<Form.Control type="text" class="form-control" id="inputTel4" placeholder='Enter le numéro du téléphone' autoComplete='off'onChange={(e) => setTel(e.target.value)}
					name='tel'/>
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
					
					<Form.Control type="text" class="form-control" id="inputAddress" placeholder="Enter Address" autoComplete='off' onChange={(e) => setAddress(e.target.value)}
					name='address'/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="text" class="form-control" id="inputSalary" placeholder="Enter Salary" autoComplete='off' onChange={(e) => setSalary(e.target.value)}
					name='salary'/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="date" class="form-control" id="inputDate" placeholder="Enter date de debut d'emploi" autoComplete='off' onChange={(e) => setDate(e.target.value)}
					name='date'/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="text" class="form-control" id="inputDesc4" placeholder='Enter Description' autoComplete='off' onChange={(e) => setDescription(e.target.value)}
					name='description'/>
				</Form.Group>
				
				
				<Form.Group controlId="formField1">
  <Form.Select onChange={(e) => setRole(e.target.value)} >
    <option value="employee">employe</option>
    <option value="stagiaire">stagiaire</option>
  </Form.Select>
</Form.Group>

				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="text" class="form-control" id="inputSpecialte4" placeholder='Enter Spécialté' autoComplete='off' onChange={(e) => setSpecialite(e.target.value)}
					name='specialite'/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control type="number" class="form-control" id="inputSpecialte4" placeholder='Enter le numero du projet' autoComplete='off' onChange={(e) => setId_project(e.target.value)}
					name='id_project'/>
				</Form.Group>
				<Form.Group class="col-12 mb-3" >
					
					<Form.Control type="file" class="form-control" id="inputGroupFile01"  onChange={handleFileInputChange}
					name='image' />
				</Form.Group>
			
				<Button variant="success" style={{width:"120px" , marginLeft:"320px"}} type="submit" block onClick={handleSubmit}>
               Ajouter
            </Button>
				
			</Form>
		</div>

	)
}

export default AddEmployee