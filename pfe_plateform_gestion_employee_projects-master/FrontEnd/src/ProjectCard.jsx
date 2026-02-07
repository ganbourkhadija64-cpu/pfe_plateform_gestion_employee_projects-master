import axios from 'axios'
import './cardP.css'
import { Link } from "react-router-dom";
import React, { useEffect, useState } from 'react'
import AddProjet from './AddProjet'
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';


const ProjectCard = ({projet}) =>{
 
  const [filterData,setFilterData]=useState([]);
  const handleFilter = (event) =>{
    const newData = filterData.filter(row => row.nom_projet.toLowerCase().includes(event.target.value.toLowerCase()))
    setData(newData);
  }

  const [data, setData] = useState([])
  

  useEffect(()=> {
    axios.get('http://localhost:8081/getProjet')
    .then(res => {
     
        setData(res.data.Result)
     
        setFilterData(res.data.Result)
    })
    .catch(err => console.log(err));
  }, [])



  const [show, setShow] = useState(false);
    
    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    useEffect(() => {
        handleClose()
      }, [projet])

      const handleDelete = (id) => {
        if(window.confirm("êtes vous sure de supprimer ce projet?")){
          axios.delete('http://localhost:8081/deleteP/'+id)
          .then(res => {
            if(res.data.Status === "Success") {
              navigate('/ProjectCard')
            }
          })
          .catch(err => console.log(err));
        }
        }



  

 return(
  <>
  <div>
   <div style={{marginTop:'1%',paddingTop:'1%',width:'90%', marginLeft:'60px',boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)'}}>
  <Link style={{margin:'2%', fontWeight:"bold" ,color:'blue', bgGradient:"linear(to-l, #7928CA, #FF0080)"}} to="/ProjectCard">la listes des projets</Link>
  <Link style={{margin:'2%', fontWeight:"bold" ,color:'blue', bgGradient:"linear(to-l, #7928CA, #FF0080)"}} to="/App2">progression des projets</Link>
  <i style={{marginLeft:'55%', fontWeight:"bold" ,color:'blue', bgGradient:"linear(to-l, #7928CA, #FF0080)"}} className="fs-4 bi-folder2"></i>
  <hr style={{width:'85%' }}/>
</div>
  <div style={{border:"1px solid white" , marginTop:"10px" ,marginLeft:'5.5%' , boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)' , width:"90%",height:'5%'}}>
  <div>
   <button class="nouveau-btn" onClick={handleShow}>+ Nouveau</button>
  </div>
<div class="search-container">

  <input type='text' placeholder='recherche...'  onChange={handleFilter} className='search' style={{padding:'6px 10px'}}></input>

</div>
 




  <div id="cards" style={{display:'flex',flexWrap:'wrap' , marginLeft:'3.5%'}}>
    
  {data.map((project, index) => (
     
     <Link to={`/projetdetail/${project.id}`} key={index} className="box" style={{boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)'}} >

 
        <h5 className="title" style={{fontSize:'20px' , color:'darkblue'}}>{project.nom_projet}</h5>
        <p className="category">{project.category}</p>
        
        <h3 className="category" style={{fontWeight:'bold'}}>{project.etat}</h3>
        
        <div style={{display:'flex' , justifyContent:'space-around'}}>
       
            <img style={{width:'30px' , height:'30px' , marginLeft:'12rem' }} src='images/deleteP.png' onClick={() => handleDelete(project.id)}/>
        
          <Link to={`/editprojet/${project.id}`}><img style={{width:'30px' , height:'30px'}} src='images/edit.png'/></Link>
       
      </div>
     
      </Link>
    ))}
    
            <div className="add" style={{width:'310px',marginTop:'2.5rem'}} onClick={handleShow}>
                <div >+</div>
                <h6>New Project</h6>
            </div>
           
  </div>
        
</div>
   </div>
      
   
      <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
          <Modal.Title>
             Ajouter Projet
          </Modal.Title>
      </Modal.Header>
      <Modal.Body>
          <AddProjet/>
      </Modal.Body>
     
  </Modal>

  </>
)}
export default ProjectCard;