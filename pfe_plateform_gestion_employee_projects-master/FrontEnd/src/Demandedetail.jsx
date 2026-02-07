import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import moment from 'moment';
import Employeepage from './Employeepage';
import { Link } from 'react-router-dom';
function Demandedetail () {
   
	const {id} = useParams();
	const navigate = useNavigate()
	const [data, setData] = useState([])
	useEffect(()=> {
		axios.get(`http://localhost:8081/conge_detail/${id}`)
		.then(res => {
		 
			setData(res.data.Result)
		})
		.catch(err => console.log(err));
	  }, [])

  return (
    <div>
        <Employeepage/>
        <div style={{width:'50%',padding:'4%', marginLeft:'25%' , marginTop:'6%' ,borderRadius:'2%', boxShadow:'4px 3px 5px 6px rgba(0, 0, 0, 0.1)'}}>
			<h2 style={{textAlign:'center' , marginTop:'1%' ,color:'#a2a8d3'}}> Demande de congé de {data.name}</h2>
            <h6> {data.email}</h6>
			<h6>demandé en : {moment(data.date).format('YYYY-MM-DD')}</h6>
            <p>{data.demande}</p>
            <p style={{color:'#ff8b00'}}>{data.reponse}</p>
			<Link to={'/Seedemande'} className='button8' style={{padding:'10px' ,width:'100px', paddingLeft:'24px' , position:'absolute', left:'67%'}}>Retour</Link>
		</div>
  </div>
  )
}

export default Demandedetail