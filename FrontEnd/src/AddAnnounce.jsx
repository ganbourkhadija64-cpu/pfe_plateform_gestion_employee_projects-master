import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Form, Button } from "react-bootstrap"

function AddStagiaire() {
	const [data, setData] = useState({
		titre: '',
        createur:'',
		description: ''
	})
	const navigate = useNavigate()

	const handleSubmit = (event) => {
		event.preventDefault();
		const formdata = new FormData();
		formdata.append("titre", data.titre);
        formdata.append("createur", data.createur);
		formdata.append("description", data.description);
		axios.post('http://localhost:8081/createAn', formdata)
		.then(res => {
			alert('annonce publié')
		})
		.catch(err => console.log(err));
	}
	return (
		<div>
			
			<Form onSubmit={handleSubmit}>
			<Form.Group style={{paddingBottom:"10px"}}>
			
					
					<Form.Control type="text" class="form-control" id="inputTitre" placeholder='Enter Titre' autoComplete='off' onChange={(e) => setTitre(e.target.value)}
					name='titre'/>
				
				</Form.Group>
				
				<Form.Group style={{paddingBottom:"10px"}}>
					<Form.Control type="text" class="form-control" id="inputCreateur" placeholder='Entrer votre nom' autoComplete='off'onChange={(e) => setCreateur(e.target.value)}
					 name='createur'/>
				</Form.Group>	

				<Form.Group style={{paddingBottom:"10px"}}>
					
				<textarea type="text" class="form-control" id="inputDesc4" placeholder='Enter Description' autoComplete='off' onChange={(e) => setDescription(e.target.value)}
					name='description'/>
				</Form.Group>
			
				<Button variant="success" style={{width:"120px" , marginLeft:"320px"}} type="submit" block>
               Ajouter
            </Button>
				
			</Form>
		</div>

	)
}

export default AddStagiaire