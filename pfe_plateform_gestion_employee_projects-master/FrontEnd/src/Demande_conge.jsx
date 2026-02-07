import axios from 'axios'
import React, { useEffect, useState } from 'react'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Conge_detail from'./Conge_detail';
import './style.css';
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import moment from'moment'
import { Link } from 'react-router-dom';
const Demande_conge = ({conge}) => {
  const [showD, setShowD] = useState(false);
  const handleShowD = () => setShowD(true);
  const handleCloseD= () => setShowD(false);

    useEffect(() => {
      handleCloseD()
    }, [conge])
  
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


  const handleAccept = (congeId) => {
  const updatedData = data.map((conge) => {
    if (conge.id === congeId) {
      return { ...conge, reponse: 'Demande accepté' };
    }
    return conge;
  });

  axios
    .put(`http://localhost:8081/updateConge/${congeId}`, { reponse: 'Demande accepté' })
    .then((res) => {
      // Update the local state with the updated data
      setData(updatedData);
      alert ("demande acceptée☺☻")
    })
    .catch((err) => {
      console.log(err);
    });
};



  const handlerefuse = (congeId) => {
  const updatedData = data.map((conge) => {
    if (conge.id === congeId) {
      return { ...conge, reponse: 'Demande refusée' };
    }
    return conge;
  });

  axios
    .put(`http://localhost:8081/updateCongerefuse/${congeId}`, { reponse: 'Demande refusé' })
    .then((res) => {
      // Update the local state with the updated data
      setData(updatedData);
      alert ("demande refusée!!!!")
    })
    .catch((err) => {
      console.log(err);
    });
};



  return (
    <div >
     <div style={{border:"1px solid white" , marginTop:"20px" , boxShadow: ' 7px 5px 7px rgba(0, 0, 0, 0.25)' , width:"95%"}}>
       
    <div class="search-container" style={{marginTop:'1%'}}>
 
    <input type='text' placeholder='recherche...' onChange={handleFilter} style={{padding:'6px 10px'}}></input>

    </div>

        </div>
        <div className="container" style={{border:"1px solid white" ,display:'flex',flexWrap:"wrap",marginTop:"20px" , width:"95%", marginLeft:'50px' }}>
        {data.map((conge, index) => (
        <div  style={{width:'30%' , border:'1px solid white' , boxShadow: '5px 5px 5px 5px rgba(0.25, 0.25, 0.25, 0.25)' ,backgroundColor:'white', margin:'10px'}}>
        <h5 style={{marginTop:'5px',marginLeft:'40%' ,color:'blue' }}></h5>
        <p style={{marginLeft:'10px'}}> <i style={{fontWeight:'bold'}}>Demandé par : </i>  {conge.name}</p>
        <p style={{marginLeft:'10px'}}> <i style={{fontWeight:'bold'}}></i> {conge.email} </p>
        <p style={{marginLeft:'10px'}}><i style={{fontWeight:'bold'}}>En: </i> {moment(conge.date).format('YYYY-MM-DD')} </p>
        <p style={{marginLeft:'10px',overflow: "hidden",height:"100px"}}>{conge.demande}</p>
        <Link to={`/conge_detail/${conge.id}`} style={{marginLeft:'15px'}}>voir plus</Link>          
       
        <div class="card-buttons" >
        <button class="button_acc" onClick={() => handleAccept(conge.id)} style={{ marginLeft: "2rem", marginBottom: '15px', marginTop: '5px' }}>
  Accepter
</button>

  <button class="button_ref"  onClick={() => handlerefuse(conge.id)} style={{ marginLeft:"4%" ,marginBottom:'15px' , marginTop:'5px'}}> Refuser
  </button>
</div>
<p style={{color:'#f09027' , fontWeight:'bold' , textAlign:'center'}}>{conge.reponse}</p>
      


        </div>  
   ))}     
    
        </div>  

        <Modal show={showD} onHide={handleCloseD}>
      <Modal.Header closeButton>
        <Modal.Title>détails de la demande</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Conge_detail conge={conge} />
      </Modal.Body>
    </Modal>
   
    </div>
  )
}

export default Demande_conge




