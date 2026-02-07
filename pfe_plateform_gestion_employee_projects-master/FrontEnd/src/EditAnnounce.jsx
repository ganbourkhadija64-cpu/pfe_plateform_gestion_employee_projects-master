import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams,useLocation } from 'react-router-dom';
import { Form, Button } from "react-bootstrap"
import { Link } from 'react-router-dom';
import './Detailemployees.css';
const EditAnnounce = () => {

	const [data, setData] = useState({
		titre: '',
		createur: '',
		description: '',
		
	})
	const navigate = useNavigate()
	
	const {id} = useParams();

	useEffect(()=> {
		axios.get(`http://localhost:8081/annonuncedetail/${id}`)
		.then(res => {
		 
		  setData(res.data.Result)
			})
		.catch(err => console.log(err));
	  }, [])
	

	const handleSubmit = (event) => {
		event.preventDefault();
		axios.put(`http://localhost:8081/updateAn/${id}`, data)
		.then(res => {
			if(res.data.Status === "Success") {
				navigate('/announce')
			}
		})
		.catch(err => console.log(err));
	}
  return (
		<div>
			<h4 style={{textAlign:'center' , marginTop:'1%' ,color:'#a2a8d3'}}>Modifier l'annonce {data.titre} </h4>
			<Form onSubmit={handleSubmit} style={{width:'50%', marginTop:'5%',paddingBottom:'5%', marginLeft:'20%' , marginTop:'2%' ,borderRadius:'2%', boxShadow:'4px 3px 5px 6px rgba(0, 0, 0, 0.1)'}}>
      <Form.Group style={{ padding: '10px' }}>
        <Form.Control style={{width:'90%' , marginLeft:'5%' }}
          type="text"
          className="form-control"
          id="inputTitre"
          placeholder="Enter le titre de l'annonce"
          autoComplete="off"
          onChange={e => setData({...data, titre: e.target.value})} value={data.titre}
          name="titre"
        />
      </Form.Group>

      <Form.Group style={{ paddingBottom: '10px' }}>
        <Form.Control style={{width:'90%' , marginLeft:'5%' }}
          type="text"
          className="form-control"
          id="inputcreateur"
          placeholder="Enter votre nom"
          autoComplete="off"
		  onChange={e => setData({...data, createur: e.target.value})} value={data.createur}
		   name="createur"
        />
      </Form.Group>

      <Form.Group style={{ paddingBottom: '10px' }}>
        <textarea
        style={{width:'90%' , marginLeft:'5%' }}
          type="text"
          className="form-control"
          id="inputDesc4"
          placeholder="Enter Description"
          autoComplete="off"
		  onChange={e => setData({...data, description: e.target.value})} value={data.description}
          name="description"
        />
      </Form.Group>

      <Button variant="success" className='button7' style={{ width: '120px'}} block type="submit">
        Modifier
      </Button>
	  <Link to={'/announce'} ><button variant="success" type="submit" className='button6' style={{width:'120px' }} >
        Retour
        </button></Link>
    </Form>
		</div>
  )
}

export default EditAnnounce