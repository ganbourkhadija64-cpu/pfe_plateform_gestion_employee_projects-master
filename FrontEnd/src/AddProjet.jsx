import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Form, Button } from "react-bootstrap"
const AddProjet= () => {
	const [nom_projet, setNom_projet] = useState('');
	const [category, setCategory] = useState('');
	const [etat, setEtat] = useState('');
	const [sujet_projet, setSujet_projet] = useState('');
	const [dateD, setDateD] = useState('');
	const [dateF, setDateF] = useState('');
  
	const handleSubmit = (event) => {
	  event.preventDefault();
  
	  // Create an object with the form data
	  const formData = {
		nom_projet,
		category,
		etat,
		sujet_projet,
		dateD,
		dateF,
	  };
  
	  // Send the form data to the server
	  axios.post('http://localhost:8081/createProjet', formData)
		.then((response) => {
		  console.log(response.data);
		  alert('inserted successfully')
		  // Clear the form fields after successful submission
		  setNom_projet('');
		  setCategory('');
		  setEtat('');
		  setSujet_projet('');
		  setDateD('');
		  setDateF('');
		})
		.catch((error) => {
		  console.log(error);
		});
	};
	return (
	/*	<div className='d-flex flex-column align-items-center pt-4'>
			<form class="row g-3 w-50" method="post" action='http://localhost:8081/createP'>
			<div class="col-12">
					
					<input type="text" class="form-control" id="inputName_projet" placeholder='Enter le nom du projet' autoComplete='off'
					name='nom_projet'/>
				</div>
				<div class="col-12">
					
					<input type="text" class="form-control" id="inputChef_projet4" placeholder='Enter le nom du chef du projet' autoComplete='off'
					name='chef_projet'/>
				</div>
				<div class="col-12">
					
					<input type="text" class="form-control" id="inputmembres_equipe4" placeholder="Enter les membres de l'équipe" autoComplete='off'
					name='membres_equipe'/>
				</div>
				<div class="col-12">

					<input type="text" class="form-control" id="inputSujet_projet4" placeholder='Enter le sujet du projet'
					name='sujet_projet'/>
				</div>

				<div class="col-12">
					
					<input type="date" class="form-control" id="inputDateD" placeholder="Enter la date de début du projet " autoComplete='off'
					name='dateD'/>
				</div>

                <div class="col-12">
					
					<input type="date" class="form-control" id="inputDateF" placeholder="Enter la date de fin du projet " autoComplete='off'
					name='dateF'/>
				</div>
				<div class="col-12">
					<button type="submit" class="btn btn-primary">Create</button>
				</div>
			</form>
		</div>
*/

<div>
			
<Form  onSubmit={handleSubmit} >
<Form.Group style={{paddingBottom:"10px"}}>

		
		<Form.Control type="text" class="form-control" id="inputName_projet" placeholder='Enter le nom du projet' autoComplete='off' onChange={(e) => setNom_projet(e.target.value)}
		name='nom_projet'/>
	
	</Form.Group>

	<Form.Group style={{paddingBottom:"10px"}}>
		
		<Form.Control type="text" class="form-control" id="inputcategory4" placeholder="Enter le category du projet" autoComplete='off'
					name='category' onChange={(e) => setCategory(e.target.value)}/>
	</Form.Group>

	

	<Form.Group controlId="formField1" style={{paddingBottom:"10px"}}>
  <Form.Select onChange={(e) => setEtat(e.target.value)} name='etat' >
    <option value="a faire">à faire</option>
    <option value="en cours">En cours</option>
	<option value="terminé">Terminé</option>
  </Form.Select>
</Form.Group>

	<Form.Group style={{paddingBottom:"10px"}}>

		<Form.Control type="text" class="form-control" id="inputSujet_projet4" placeholder='Enter le sujet du projet'
					name='sujet_projet' onChange={(e) => setSujet_projet(e.target.value)} />
	</Form.Group>

	<Form.Group style={{paddingBottom:"10px"}}>
		
		<Form.Control type="date" class="form-control" id="inputDateD" placeholder="Enter la date de début du projet " autoComplete='off'
					name='dateD' onChange={(e) => setDateD(e.target.value)}/>
	</Form.Group>
	<Form.Group style={{paddingBottom:"10px"}}>
		
		<Form.Control type="date" class="form-control" id="inputDateF" placeholder="Enter la date de fin du projet " autoComplete='off'
					name='dateF' onChange={(e) => setDateF(e.target.value)}/>
	</Form.Group>

	<Button variant="success" style={{width:"120px" , marginLeft:"320px"}} type="submit" block>
   Ajouter
</Button>
	
</Form>
</div>

	)
}

export default AddProjet