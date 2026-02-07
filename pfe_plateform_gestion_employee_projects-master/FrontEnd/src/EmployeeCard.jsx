import './cardP.css'
import { Link } from "react-router-dom";
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import AddEmployee from './AddEmployee'
import Detailemployees from './Detailemployees'
const EmployeeCard = ({employee}) => {
  const [filterData,setFilterData]=useState([]);
  const handleFilter = (event) =>{
    const newData = filterData.filter(row => row.name.toLowerCase().includes(event.target.value.toLowerCase()))
    setData(newData);
  }

  const [data, setData] = useState([])


  useEffect(()=> {
    axios.get('http://localhost:8081/getEmployee')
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
      }, [employee])
      const [showD, setShowD] = useState(false);
    
      const handleShowD = () => setShowD(true);
      const handleCloseD = () => setShowD(false);
  
      useEffect(() => {
          handleCloseD()
        }, [employee])
 return(
  <>
  <div style={{backgroundColor:" rgb(245, 253, 255)"}}>
  <div style={{marginTop:'1%',paddingTop:'1%',width:'90%', marginLeft:'60px',boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)' , backgroundColor:'white'}}>
<Link style={{margin:'2%', fontWeight:"bold" ,color:'blue', bgGradient:"linear(to-l, #7928CA, #FF0080)"}} to="/employee">Liste </Link>
<Link style={{margin:'2%', fontWeight:"bold" ,color:'blue', bgGradient:"linear(to-l, #7928CA, #FF0080)"}} to="/EmployeeCard">Cartes</Link>
<i style={{marginLeft:'77%', fontWeight:"bold" ,color:'blue', bgGradient:"linear(to-l, #7928CA, #FF0080)"}} className="fs-4 bi-person-fill"></i>
<hr style={{width:'85%' }}/>
</div>
    <div className="container" style={{marginTop:'-2%'}}>
 <div>
       <button class="nouveau-btn" onClick={handleShow} style={{marginLeft:'45px'}}>+ Nouveau</button>
    </div>
<div class="search-container" style={{marginLeft:'70%'}}>
 
   <input type='text' placeholder='recherche...' onChange={handleFilter} style={{padding:'6px 10px'}}></input>
 
</div>



  <div className="cd"> 
<div id="cardE" style={{display:'flex',flexWrap:'wrap' , marginLeft:'3.5%'}}>
    


{data.map((employee, index) => (
    <div class="boxE" style={{height:'330px',boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)'}}>
     <Link to={`/detailemployees/${employee.id}`}> <img src='images/seemore.png' style={{marginLeft:'90%' , width:'20px' , height:'20px'}}/></Link>
    <img src={'http://localhost:8081' + employee.image} alt="" className="imageE" style={{boxShadow: '2px 2px 0px 2px rgba(0.25, 0, 0.25, 0.25)'}}/>
    <p style={{fontWeight:'bold'}}  className="name">{employee.name}</p>
    <p style={{fontWeight:'bold'}}  className="email">{employee.email}</p>
    <p style={{fontWeight:'bold'}}  className="tel"> {employee.tel}</p>
    <p style={{fontWeight:'bold'}}  className="spe"> {employee.specialite}</p>
    <p className="role" style={{border:'1px blue solid' , borderRadius:'38%',width:'90px' ,marginLeft:'30%',color:'#5585b5',backgroundColor:'#eaf6f6'}}>{employee.role}</p>
    
    </div>
    ))}
  
  
        
            <div className="addE" onClick={handleShow} style={{width:'26%',height:'330px',marginTop:'2.7rem' , paddingTop:'12%' , boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)'}}>
                <div >+</div>
                <h6>New employé</h6>
            </div>
           
</div>
</div>
</div>    
      </div>
       <Modal show={show} onHide={handleClose}>
       <Modal.Header closeButton>
           <Modal.Title>
              Ajouter Employee
           </Modal.Title>
       </Modal.Header>
       <Modal.Body>
           <AddEmployee/>
       </Modal.Body>
      
   </Modal>

   <Modal show={showD} onHide={handleCloseD}>
       <Modal.Header closeButton>
           <Modal.Title>
              Les détails d'employée
           </Modal.Title>
       </Modal.Header>
       <Modal.Body>
           <Detailemployees/>
       </Modal.Body>
      
   </Modal>

   </>
    
)}
export default EmployeeCard;