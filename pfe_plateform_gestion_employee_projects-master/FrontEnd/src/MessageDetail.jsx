import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
function MessageDetail() {
 
	const {id} = useParams();
	const navigate = useNavigate()
	const [data, setData] = useState([])
	useEffect(()=> {
		axios.get(`http://localhost:8081/messagedetail/${id}`)
		.then(res => {
		 
			setData(res.data.Result)
		})
		.catch(err => console.log(err));
	  }, [])

  return (
		
		<div style={{width:'50%',padding:'4%', marginLeft:'25%' , marginTop:'6%' ,borderRadius:'2%', boxShadow:'4px 3px 5px 6px rgba(0, 0, 0, 0.1)'}}>
		<h5 >Envoyé par :{data.name}</h5>
		<h6> {data.email}</h6>
		<h6>Le sujet de ce message  : {data.sujet}</h6>
		<p>{data.message}</p>
		<Link to={'/Message'} className='button8' style={{padding:'10px' ,width:'100px', paddingLeft:'24px' , position:'absolute', left:'69%'}}>Retour</Link>
	</div>
  )
}

export default MessageDetail