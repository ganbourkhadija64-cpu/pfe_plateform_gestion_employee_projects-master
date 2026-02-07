import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import moment from 'moment';
import { Link } from 'react-router-dom';
import Employeepage from './Employeepage';
function Detailan() {
	const {id} = useParams();
	const navigate = useNavigate()
	const [data, setData] = useState([])
	useEffect(()=> {
		axios.get(`http://localhost:8081/annonuncedetail/${id}`)
		.then(res => {
		 
			setData(res.data.Result)
		})
		.catch(err => console.log(err));
	  }, [])

  return (
	<>
	<Employeepage/>
	<div style={{width:'50%',padding:'3%', marginLeft:'25%' , marginTop:'6%' ,borderRadius:'2%', boxShadow:'4px 3px 5px 6px rgba(0, 0, 0, 0.1)'}}>
	<h2 style={{textAlign:'center' , marginTop:'1%' ,color:'#a2a8d3'}}>{data.titre}</h2>
	<h6>crée par : {data.createur}</h6>
	<h6>en : {moment(data.date).format('YYYY-MM-DD')}</h6>
	<p>{data.description}</p>
	<Link to={'/announceEmp'} className='button8' style={{padding:'10px' ,width:'100px', paddingLeft:'24px' , position:'absolute', left:'65%'}}>Retour</Link>
</div>
</>
  )
}

export default Detailan