import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Conge_detail from'./Conge_detail';
import './style.css';
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import Employeepage from './Employeepage';
import Demande from './Demande';
import moment from 'moment';

const Seedemande = ({conge,demande}) => {
  const [showD, setShowD] = useState(false);

  const handleShowD = () => setShowD(true);
  const handleCloseD= () => setShowD(false);

 
    useEffect(() => {
      handleCloseD()
    }, [conge])

    const [show, setShow] = useState(false);
    const handleShow = () => setShow(true);
    const handleClose= () => setShow(false);
   
      useEffect(() => {
        handleCloseD()
      }, [demande])




  const [filterData,setFilterData]=useState([]);
  const handleFilter = (event) =>{
    const newData = filterData.filter(row => row.name.toLowerCase().includes(event.target.value.toLowerCase()))
    setData(newData);
  }

  const [data, setData] = useState([])


  useEffect(()=> {
    axios.get('http://localhost:8081/getConge')
    .then(res => {
     
        setData(res.data.Result)
     
        setFilterData(res.data.Result)
    })
    .catch(err => console.log(err));
  }, [])


  return (
    <div >
         <Employeepage/>
     <div style={{ display:'flex',border:"1px solid white" , marginTop:"20px"  , width:"100%"}}>
<div>
<button class="button-90" role="button" onClick={handleShowD}>Demander un congé</button>
</div>
    <div class="search-container" style={{marginLeft:'800px',width:'350px',marginTop:'1%'}}>
 
    <input type='text' placeholder='recherche...' onChange={handleFilter} style={{padding:'6px 10px'}}></input>

    </div>

        </div>
        <div className="container" style={{border:"1px solid white" ,display:'flex',flexWrap:"wrap",marginTop:"20px" , width:"95%", marginLeft:'120px' }}>
        {data.map((conge, index) => (
        <div  style={{width:'30%' , border:'1px solid white' , boxShadow: '5px 5px 5px 5px rgba(0.25, 0.25, 0.25, 0.25)' ,backgroundColor:'white', margin:'10px'}}>
        <h5 style={{marginTop:'5px',marginLeft:'40%' ,color:'blue' }}></h5>
        <p style={{marginLeft:'10px'}}> <i style={{fontWeight:'bold'}}>Demandé par : </i>  {conge.name}</p>
        <p style={{marginLeft:'10px'}}> <i style={{fontWeight:'bold'}}>Email :</i> {conge.email} </p>
        <p style={{marginLeft:'10px'}}><i style={{fontWeight:'bold'}}>En: </i>  {moment(conge.date).format('YYYY-MM-DD')} </p>
        <p style={{marginLeft:'10px',overflow: "hidden",height:"100px"}}>{conge.demande}</p>
        <Link to={`/demandedetail/${conge.id}`}  style={{marginLeft:'15px'}}>voir plus</Link>          
       <p style={{color:'#f09027' , fontWeight:'bold' , textAlign:'center'}}>{conge.reponse}</p>
      


        </div>  
   ))}     
    
        </div>  

        <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>détails de congés</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Conge_detail conge={conge} />
      </Modal.Body>
    </Modal>

    <Modal show={showD} onHide={handleCloseD}>
      <Modal.Header closeButton>
        <Modal.Title>Demander un congé</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Demande demande={demande} />
      </Modal.Body>
    </Modal>

   
    </div>
  )
}

export default Seedemande




