import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import AddAnnounce from './AddAnnounce'
import EditAnnounce from './EditAnnounce'
import AnnounceDetail from './AnnounceDetail'
import Employeepage from './Employeepage';
import moment from 'moment';
const AnnounceEmp = ({announce}) => {

    const [showD, setShowD] = useState(false);

    const handleShowD = () => setShowD(true);
    const handleCloseD= () => setShowD(false);


      useEffect(() => {
        handleCloseD()
      }, [announce])
    

      const [filterData,setFilterData]=useState([]);
  const handleFilter = (event) =>{
    const newData = filterData.filter(row => row.titre.toLowerCase().includes(event.target.value.toLowerCase()))
    setData(newData);
  }

  const [data, setData] = useState([])


  useEffect(()=> {
    axios.get('http://localhost:8081/getAnnounce')
    .then(res => {
     
        setData(res.data.Result)
     
        setFilterData(res.data.Result)
    })
    .catch(err => console.log(err));
  }, [])

  

  return (
    <div >
        <Employeepage/>
     <div style={{border:"1px solid white" , marginTop:"80px"  , width:"95%"}}>
    <div class="search-container">
 
    <input type='text' placeholder='recherche...'  onChange={handleFilter}  style={{padding:'6px 10px'}}></input>

    </div>

        </div>
        <div className="container" style={{border:"1px solid white" ,display:'flex',flexWrap:"wrap",marginTop:"20px" , width:"99%", marginLeft:'120px' }}>
        {data.map((announce, index) => (
        <div key={index}  style={{width:'31%' , border:'1px solid white' , boxShadow: '5px 5px 5px 5px rgba(0.25, 0.25, 0.25, 0.25)' ,backgroundColor:'white', margin:'10px' , padding:'5px'}}>
        <h5 style={{marginTop:'5px',textAlign:'center' ,color:'blue' }}>{announce.titre}</h5>
        <p style={{marginLeft:'10px'}}> <i style={{fontWeight:'bold'}}>Crée par</i> : {announce.createur}</p>
        <p style={{marginLeft:'10px'}}><i style={{fontWeight:'bold'}}>En</i> : {moment(announce.date).format('YYYY-MM-DD')}</p>
        <p style={{marginLeft:'10px',overflow: "hidden",height:"100px"}}>{announce.description}.</p>
        <Link to={`/detailan/${announce.id}`} style={{marginLeft:'15px'}}>voir plus</Link>        
       
       

        </div>  
         ))}  
        
       
        </div>  

     

    <Modal show={showD} onHide={handleCloseD}>
      <Modal.Header closeButton>
        <Modal.Title>Détails Announce</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <AnnounceDetail announce={announce} />
      </Modal.Body>
    </Modal>
   
    </div>
  )
}

export default AnnounceEmp