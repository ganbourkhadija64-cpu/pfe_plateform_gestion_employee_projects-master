import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import './style.css'

import Contact from './Contact';
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
function Employeepage(demande,contact) {

    const navigate = useNavigate()
    const handleLogout = () => {
      axios.get('http://localhost:8081/logout')
      .then(res => {
        if(res.data.Status==="Success"){
          navigate('/EmployeeLogin');
        }
        else{
          alert('problème en deconnection')
        }
      })
      .catch(err => console.log(err));
  }


    const [showD, setShowD] = useState(false);
    const [show, setShow] = useState(false);
    const handleShowD = () => setShowD(true);
    const handleCloseD= () => setShowD(false);
    const handleShow = () => setShow(true);
    const handleClose= () => setShow(false);
   
      useEffect(() => {
        handleCloseD()
      }, [demande])

      useEffect(() => {
        handleClose()
      }, [contact])
  return (
    <div>
        <div class="col p-0 m-0">
            
					<div className='p-2 d-flex justify-content-left shadow' style={{backgroundColor:'#e9ecfa',marginTop:'5px',boxShadow: '5px 5px 5px 4px rgba(0.25, 0.5, 0, 0.5)'}} >
        
          <img src='images/logoS.jpg' style={{marginLeft:'6%', width:'60px' , height:'60px' , borderRadius:'50%',marginTop:'5px' }}/>
					<h4 style={{marginTop:'15px'}} className='h4'> Meknes Chrono</h4>	
            

                         <div style={{marginTop:'1.5%' ,marginLeft:'50rem' }}>
          <button class="dec" role="button"  onClick={handleLogout}>Déconnecter</button>

						
						</div>
          
					</div>
        <nav className='naviga'>
  <ul className='ul'>
    <li className='li'><a className='a' href="/Projetemployee">Projets </a></li>
    <li className='li'><a className='a' href="/AnnounceEmp">annonces</a></li>
    <li className='li'><a className='a' href='/Seedemande'>Demande congé</a></li>
    <li className='li'><a className='a' onClick={handleShow}>Contact</a></li>
  </ul>
</nav>
          </div>


        
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Contacter l 'admins</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Contact contact={contact} />
      </Modal.Body>
    </Modal>
   
    </div>
  )
}

export default Employeepage