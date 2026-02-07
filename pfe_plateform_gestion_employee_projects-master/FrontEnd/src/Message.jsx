import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import MessageDetail from './MessageDetail'
import { MdDelete } from 'react-icons/md';
const Message = ({message}) => {
    const [showD, setShowD] = useState(false);

    const handleShowD = () => setShowD(true);
    const handleCloseD= () => setShowD(false);

   
      useEffect(() => {
        handleCloseD()
      }, [message])
    


    const [filterData,setFilterData]=useState([]);
    const handleFilter = (event) =>{
      const newData = filterData.filter(row => row.name.toLowerCase().includes(event.target.value.toLowerCase()))
      setData(newData);
    }

    const [data, setData] = useState([])


    useEffect(()=> {
      axios.get('http://localhost:8081/getMessage')
      .then(res => {
       
          setData(res.data.Result)
       
          setFilterData(res.data.Result)
      })
      .catch(err => console.log(err));
    }, [])

    
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8081/deleteM/${id}`);
      window.location.reload()
    } catch (err) {
      console.log(err);
    }
  };
  
    return (
      <div style={{}}>
         <div style={{border:"1px solid white" , marginTop:"70px" , boxShadow: ' 7px 5px 7px rgba(0, 0, 0, 0.25)' , width:"95%"}}>
    <div class="search-container">
 
    <input type='text' placeholder='recherche...'  onChange={handleFilter}  style={{padding:'6px 10px'}}></input>

    </div>
    </div>

    <div className="container" style={{ backgroundColor:'#edf7fa',border: "1px solid white", flexWrap: "wrap", marginTop: "20px", width: "97%", marginLeft: '10px' }}>
  {data.map((message, index) => (
    <div key={index} style={{ width: '99%', height: '65px', display: 'flex', border: '1px solid gray', borderRadius: '0%', boxShadow: '5px 5px 5px rgba(0.25, 0.25, 0.25, 0.25)', backgroundColor: 'white', margin: '8px' }}>
      <h6 style={{ textAlign:'center',marginTop:'2px', color: '#407088' }}>{message.name}:</h6>
      <p style={{ marginLeft: '10px', marginTop: '2%', overflow: "hidden" }}>{message.message}.</p>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', marginRight: '15px' }}>
        <Link to={`/messagedetail/${message.id}`} style={{ marginLeft: '20px', marginTop: '2%' ,color:'#5dacbd'}}>voir plus</Link>
        <button style={{ color: '#df0e62', width: '10px', height: '10px' }} onClick={() => handleDelete(message.id)}><MdDelete /></button>
      </div>
    </div>
  ))}
</div>


     <Modal show={showD} onHide={handleCloseD}>
      <Modal.Header closeButton>
        <Modal.Title>Détails message</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <MessageDetail message={message} />
      </Modal.Body>
    </Modal>
     </div>
    )
  }
  
  export default Message