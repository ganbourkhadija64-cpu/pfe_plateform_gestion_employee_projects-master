import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import AddAnnounce from './AddAnnounce'
import EditAnnounce from './EditAnnounce'
import AnnounceDetail from './AnnounceDetail'
import moment from'moment'
const Announce = ({announce}) => {
    const [show, setShow] = useState(false);
    const [showE, setShowE] = useState(false);
    const [showD, setShowD] = useState(false);
    const handleShow = () => setShow(true);
    const handleShowE = () => setShowE(true);
    const handleShowD = () => setShowD(true);
    const handleClose = () => setShow(false);
    const handleCloseE = () => setShowE(false);
    const handleCloseD= () => setShowD(false);

    useEffect(() => {
        handleClose()
      }, [announce])
      useEffect(() => {
        handleCloseE()
      }, [announce])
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

  const handleDelete = (id) => {
    if(window.confirm("êtes vous sure de supprimer ce employé?")){
      axios.delete('http://localhost:8081/deleteAn/'+id)
      .then(res => {
        if(res.data.Status === "Success") {
          window.location.reload(true);
        }
      })
      .catch(err => console.log(err));
    }
    }
  return (
    <div >
     <div style={{border:"1px solid white" , marginTop:"20px" , boxShadow: ' 7px 5px 7px rgba(0, 0, 0, 0.25)' , width:"95%"}}>
        <div>
       <button class="nouveau-btn" onClick={handleShow}>+ Nouveau</button>
        </div>
    <div class="search-container">
 
    <input type='text' placeholder='recherche...'  onChange={handleFilter}  style={{padding:'6px 10px'}}></input>

    </div>

        </div>
        <div className="container" style={{border:"1px solid white" ,display:'flex',flexWrap:"wrap",marginTop:"20px" , width:"95%", marginLeft:'50px' }}>
        {data.map((announce, index) => (
        <div key={index}  style={{width:'30%' , border:'1px solid white' , boxShadow: '5px 5px 5px 5px rgba(0.25, 0.25, 0.25, 0.25)' ,backgroundColor:'white', margin:'10px'}}>
        <h5 style={{marginTop:'5px',textAlign:"center" ,color:'blue' }}>{announce.titre}</h5>
        <p style={{marginLeft:'10px'}}> <i style={{fontWeight:'bold'}}>Crée par</i> : {announce.createur}</p>
        <p style={{marginLeft:'10px'}}><i style={{fontWeight:'bold'}}>En</i> : {moment(announce.date).format('YYYY-MM-DD')}</p>
        <p style={{marginLeft:'10px',overflow: "hidden",height:"100px"}}>{announce.description}.</p>
        <Link to={`/announcedetail/${announce.id}`} style={{marginLeft:'15px'}}>voir plus</Link>        
       
        <div class="card-buttons" >
  <button class="delete-button"  style={{borderRadius:'50%' , marginLeft:"7rem",marginBottom:'2px'}} >
  <img style={{width:'30px' , height:'30px'}} src='images/delete.png' onClick={() => handleDelete(announce.id)}/>
  </button>
  <button class="edit-button" style={{borderRadius:'50%', marginLeft:"5%"}}>
 <Link to={`/EditAnnounce/${announce.id}`}> <img style={{width:'30px' , height:'30px'}} src='images/edit.png'/> </Link>
  </button>
</div>

        </div>  
         ))}  
        
        <Link onClick={handleShow}>
            <div className="addA" style={{height:'315px', border:'1px solid white' , boxShadow: '5px 5px 5px 5px rgba(0.25, 0.25, 0.25, 0.25)' ,backgroundColor:'white', margin:'10px'}}>
                <div >+</div>
                <h6>Nouveau annonce</h6>
            </div>
            </Link>  
        </div>  

        <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
            <Modal.Title>
               Ajouter Announce
            </Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <AddAnnounce/>
        </Modal.Body>
       
    </Modal>

    <Modal show={showE} onHide={handleCloseE}>
      <Modal.Header closeButton>
        <Modal.Title>Edit Announce</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <EditAnnounce announce={announce} />
      </Modal.Body>
    </Modal>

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

export default Announce