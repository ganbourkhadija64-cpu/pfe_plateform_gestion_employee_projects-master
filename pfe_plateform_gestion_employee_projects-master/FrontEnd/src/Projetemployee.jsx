import axios from 'axios'
import './cardP.css'
import { Link } from "react-router-dom";
import React, { useEffect, useState } from 'react'
import Employeepage from './Employeepage';
function Projetemployee() {
 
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



  return (
    <div>
        <Employeepage/>
        <div class="search-container" style={{marginTop:'20px'}}>

  <input type='text' placeholder='recherche...'  onChange={handleFilter} className='search' style={{padding:'6px 10px'}}></input>

</div>
 
        <div id="cards" style={{display:'flex',flexWrap:'wrap' , marginLeft:'3.5%' , marginTop:'-2%'}}>
    
    {data.map((project, index) => (
       
       <Link to={`/tasks/${project.id}`} key={index} className="box" style={{boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)'}} >
  
   
          <h5 className="title" style={{fontSize:'20px' , color:'darkblue'}}>{project.nom_projet}</h5>
          <p className="category">{project.category}</p>
          
          <h3 className="category" style={{fontWeight:'bold'}}>{project.etat}</h3>
          
          <div >
    
        </div>
       
        </Link>
      ))}
    </div>
    </div>
  )
}

export default Projetemployee