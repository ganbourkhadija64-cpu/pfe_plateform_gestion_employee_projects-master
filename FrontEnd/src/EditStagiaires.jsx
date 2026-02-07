import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

function EditStagiaires() {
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
        encadrant:''
	})
	const navigate = useNavigate()
	
	const {id} = useParams();

	useEffect(()=> {
		axios.get('http://localhost:8081/getS/'+id)
		.then(res => {
			setData({...data, name: res.data.Result[0].name,
				tel: res.data.Result[0].tel,
				email: res.data.Result[0].email,
				password:res.data.Result[0].password,
				description: res.data.Result[0].description,
		        role: res.data.Result[0].role,
                specialite:res.data.Result[0].specialite,
                type_stage:res.data.Result[0].type_stage,
                duree_stage:res.data.Result[0].duree_stage,
                dateD:res.data.Result[0].dateD,
                dateF:res.data.Result[0].dateF,
                niveau:res.data.Result[0].niveau,
                encadrant:res.data.Result[0].encadrant,
		        
	

			})
		})
		.catch(err =>console.log(err));
	}, [])

	const handleSubmit = (event) => {
		event.preventDefault();
		axios.put('http://localhost:8081/updateS/'+id, data)
		.then(res => {
			if(res.data.Status === "Success") {
				navigate('/stagiaire')
			}
		})
		.catch(err => console.log(err));
	}
  return (
    <div className='d-flex flex-column align-items-center pt-4'>
			<h2>Update Stagiaire</h2>
			<form class="row g-3 w-50" onSubmit={handleSubmit}>
			<div class="col-12">
					
					<input type="text" class="form-control" id="inputName" placeholder='Enter Name' autoComplete='off'
					onChange={e => setData({...data, name: e.target.value})} value={data.name}/>
				</div>
				<div class="col-12">
					
					<input type="text" class="form-control" id="inputTel" placeholder='Enter numero de telephone' autoComplete='off'
					onChange={e => setData({...data, tel: e.target.value})} value={data.tel}/>
				</div>
				<div class="col-12">
					
					<input type="email" class="form-control" id="inputEmail4" placeholder='Enter Email' autoComplete='off'
					onChange={e => setData({...data, email: e.target.value})} value={data.email}/>
				</div>
				<div class="col-12">
					
					<input type="Password" class="form-control" id="inputPassword4" placeholder='Enter Password' autoComplete='off'
					onChange={e => setData({...data, password: e.target.value})} value={data.password}/>
				</div>

				<div class="col-12">
				
					<input type="text" class="form-control" id="inputDescription" placeholder="1234 Main St" autoComplete='off'
					onChange={e => setData({...data, description: e.target.value})} value={data.description}/>
				</div>
				<div class="col-12">
					
					<input type="text" class="form-control" id="inputRole" placeholder="1234 Main St" autoComplete='off'
					onChange={e => setData({...data, role: e.target.value})} value={data.role}/>
				</div>
				<div class="col-12">
					
					<input type="text" class="form-control" id="inputSpecialite" placeholder="1234 Main St" autoComplete='off'
					onChange={e => setData({...data, specialite: e.target.value})} value={data.specialite}/>
				</div>
                <div class="col-12">
					
					<input type="text" class="form-control" id="inputType_stage" placeholder="Enter le type de stage" autoComplete='off'
					onChange={e => setData({...data, type_stage: e.target.value})} value={data.type_stage}/>
				</div>

                <div class="col-12">
					
					<input type="text" class="form-control" id="inputDuree_stage" placeholder="Enter le durée du stage" autoComplete='off'
					onChange={e => setData({...data, duree_stage: e.target.value})} value={data.duree_stage}/>
				</div>

                <div class="col-12">
					
					<input type="date" class="form-control" id="inputDateD" placeholder="Enter la date de début" autoComplete='off' 
					onChange={e => setData({...data, dateD: e.target.value})} value={data.dateD}/>
				</div>

                <div class="col-12">
					
					<input type="date" class="form-control" id="inputDateF" placeholder="Enter la date de fin" autoComplete='off'
					onChange={e => setData({...data, dateF: e.target.value})} value={data.dateF}/>
				</div>


                <div class="col-12">
					
					<input type="text" class="form-control" id="inputNiveau" placeholder="Enter le niveau du stagiaire" autoComplete='off'
					onChange={e => setData({...data, niveau: e.target.value})} value={data.niveau}/>
				</div>

                <div class="col-12">
					
					<input type="text" class="form-control" id="inputEncadrant" placeholder="Enter l'encadrant du stagiaire" autoComplete='off'
					onChange={e => setData({...data, encadrant: e.target.value})} value={data.encadrant}/>
				</div>
				
				<div class="col-12">
					<button type="submit" class="btn btn-primary">Update</button>
				</div>
			</form>
		</div>
  )
}

export default EditStagiaires