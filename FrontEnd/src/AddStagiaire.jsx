import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

function AddStagiaire() {
	const [data, setData] = useState({
		name: '',
        tel:'',
		email: '',
		password: '',
		description: '',
		role: '',
        specialite:'',
        type_stage:'',
        duree_stage:'',
        dateD:'',
        dateF:'',
        niveau:'',
        encadrant:'',
		image: ''
	})
	const navigate = useNavigate()

	const handleSubmit = (event) => {
		event.preventDefault();
		const formdata = new FormData();
		formdata.append("name", data.name);
        formdata.append("tel", data.tel);
		formdata.append("email", data.email);
		formdata.append("password", data.password);
		formdata.append("description", data.description);
		formdata.append("role", data.role);
        formdata.append("specialite", data.specialite);
		formdata.append("type_stage", data.type_stage);
		formdata.append("duree_stage", data.duree_stage);
		formdata.append("dateD", data.dateD);
        formdata.append("dateF", data.dateF);
		formdata.append("niveau", data.niveau);
		formdata.append("encadrant", data.encadrant);
		formdata.append("image", data.image);
		axios.post('http://localhost:8081/createS', formdata)
		.then(res => {
			navigate('/stagiaire')
		})
		.catch(err => console.log(err));
	}
	return (
		<div className='d-flex flex-column align-items-center pt-4'>
			
			<form class="row g-3 w-50" method="post" action='http://localhost:8081/createS'>
			<div class="col-12">
					
					<input type="text" class="form-control" id="inputName" placeholder='Enter Name' autoComplete='off'
					name='name'/>
				</div>
				<div class="col-12">
					
					<input type="text" class="form-control" id="inputTel4" placeholder='Enter le numéro du téléphone' autoComplete='off'
					name='tel'/>
				</div>
				<div class="col-12">
					
					<input type="email" class="form-control" id="inputEmail4" placeholder='Enter Email' autoComplete='off'
					name='email'/>
				</div>
				<div class="col-12">

					<input type="password" class="form-control" id="inputPassword4" placeholder='Enter Password'
					name='password'/>
				</div>

				<div class="col-12">
					
					<input type="text" class="form-control" id="inputDesc4" placeholder='Enter Description' autoComplete='off'
					name='description'/>
				</div>
				
				<div class="col-12">

					<input type="text" class="form-control" id="inputRole" placeholder="enter role" autoComplete='off'
					name='role'/>
				</div>
				<div class="col-12">
					
					<input type="text" class="form-control" id="inputSpecialte4" placeholder='Enter Spécialté' autoComplete='off'
					name='specialite'/>
				</div>
                <div class="col-12">
					
					<input type="text" class="form-control" id="inputType_stage4" placeholder='Enter le type de stage' autoComplete='off'
					name='type_stage'/>
				</div>
                <div class="col-12">
					
					<input type="text" class="form-control" id="inputDuree_stage4" placeholder='Enter la durée de stage' autoComplete='off'
					name='duree_stage'/>
				</div>
                <div class="col-12">
					
					<input type="date" class="form-control" id="inputDateD4" placeholder='Enter la date de début de stage' autoComplete='off'
					name='dateD'/>
				</div>
                <div class="col-12">
					
					<input type="date" class="form-control" id="inputDateF4" placeholder='Enter la date de fin de stage' autoComplete='off'
					name='dateF'/>
				</div>
                
                <div class="col-12">
					
					<input type="text" class="form-control" id="inputNiveau4" placeholder='Enter le niveau du stagiaire' autoComplete='off'
					name='niveau'/>
				</div>

                <div class="col-12">
					
					<input type="text" class="form-control" id="inputEncadrant4" placeholder="Enter l'encadrant du stagiaire" autoComplete='off'
					name='encadrant'/>
				</div>
				<div class="col-12 mb-3">
					<label class="form-label" for="inputGroupFile01">Select Image</label>
					<input type="file" class="form-control" id="inputGroupFile01"
					name='image'/>
				</div>
				<div class="col-12">
					<button type="submit" class="btn btn-primary">Create</button>
				</div>
			</form>
		</div>

	)
}

export default AddStagiaire