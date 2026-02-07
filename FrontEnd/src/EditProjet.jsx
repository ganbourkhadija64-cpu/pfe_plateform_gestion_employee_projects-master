import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Form } from 'react-bootstrap';
function EditProjet() {
	const [data, setData] = useState({
        nom_projet: '',
		category: '',
		sujet_projet: '',
		etat:'',
		dateD: '',
		dateF:'',
		
	})
	const navigate = useNavigate()
	
	const {id} = useParams();

	useEffect(()=> {
		axios.get(`http://localhost:8081/projetdetail/${id}`)
		.then(res => {
		 
		  setData(res.data.Result)
			})
		.catch(err => console.log(err));
	  }, [])
	

	const handleSubmit = (event) => {
		event.preventDefault();
		axios.put(`http://localhost:8081/updateP/${id}`, data)
		.then(res => {
			if(res.data.Status === "Success") {
				navigate('/ProjectCard')
			}
		})
		.catch(err => console.log(err));
	}
  return (
	<>
    <div className='d-flex flex-column align-items-center pt-4'>
			<h4 style={{textAlign:'center' , marginTop:'1%' ,color:'#a2a8d3'}}>Modifier le projet {data.nom_projet}</h4>
			<form class="row g-3 w-50"style={{paddingBottom:'5%',width:'50%', marginLeft:'0%' , marginTop:'2%' ,borderRadius:'2%', boxShadow:'4px 3px 5px 6px rgba(0, 0, 0, 0.1)'}}>
			<div class="col-12" style={{padding:'1px'}}>
					
            <input style={{width:'90%' , marginLeft:'5%' }} type="text" class="form-control" id="inputName_projet" placeholder='Enter le nom du projet' autoComplete='off'
					onChange={e => setData({...data, nom_projet: e.target.value})} value={data.nom_projet}/>
				</div>
				<div class="col-12" style={{padding:'1px'}}>
					
                <input style={{width:'90%' , marginLeft:'5%' }} type="text" class="form-control" id="category" placeholder='Enter la categorie du projet' autoComplete='off'
				onChange={e => setData({...data, category: e.target.value})} value={data.category}/>
				</div>

				<div class="col-12" style={{padding:'1px'}}>
					
                <input style={{width:'90%' , marginLeft:'5%' }} type="text" class="form-control" id="inputSujet_projet4" placeholder='Enter le sujet du projet'
					onChange={e => setData({...data, sujet_projet: e.target.value})} value={data.sujet_projet}/>
				</div>

				<Form.Group  controlId="formField1" style={{paddingBottom:"10px"}}>
  <Form.Select style={{width:'92%' , marginLeft:'4%' }} onChange={e => setData({...data, etat: e.target.value})} value={data.etat} name='etat' >
    <option value="a faire">à faire</option>
    <option value="en cours">En cours</option>
	<option value="terminé">Terminé</option>
  </Form.Select>
</Form.Group>
				<div class="col-12" style={{padding:'1px'}}>
					
                <input style={{width:'90%' , marginLeft:'5%' }} type="date" class="form-control" id="inputDateD" placeholder="Enter la date de début du projet " autoComplete='off'
					onChange={e => setData({...data, dateD: e.target.value})} value={data.dateD}/>
				</div>
				<div class="col-12" style={{padding:'1px'}}>
					
				<input style={{width:'90%' , marginLeft:'5%'}} type="date" class="form-control" id="inputDateF" placeholder="Enter la date de fin du projet " autoComplete='off'
					onChange={e => setData({...data, dateF: e.target.value})} value={data.dateF}/>
				</div>

			

			</form>
		</div>
						<div class="col-12" style={{padding:'1px'}}>
						<button onClick={handleSubmit} variant="success" type="submit" className='button4' style={{width:'150px' , right:'29%'}} >
				  Modifier
				</button>
				<Link to={'/ProjectCard'} ><button variant="success" type="submit" className='button5' style={{width:'150px' }} >
				  Retour
				</button></Link>
						</div>
						</>
  )
}

export default EditProjet