import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import'./style.css'
import DataTable from 'react-data-table-component'
import { MdDelete, MdEdit } from 'react-icons/md';
import './cardP.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button, OverlayTrigger, Tooltip } from 'react-bootstrap';
import AddEmployee from './AddEmployee'
import EditEmployee from './EditEmployee'
const customStyles={
  headRow:{
    style:{
      backgroundColor:"lightblue",
      color:"white",
      marginTop:"5px"
    }
  },
  headCells:{
    style:{
      fontSize:"16px",
      fontWeight:"600",
      textTransform:"uppercase"
    },
  },
  cells:{
    style:{
      fonstSize:"15px"
    }
  },
  actionBtn: {
    marginLeft: '10px',
    cursor: 'pointer',
  },
  deleteIcon: {
    color: '#dc3545',
  },
  editIcon: {
    color: '#007bff',
  },
}

const Employee = ({employee}) => {
  
  const column  =[
    {
      name:'id',
      selector:row=>row.id,
      sortable:true
    },
    {
      name:"",
      selector: row => <img src={'http://localhost:8081' + row.image} className='imageemp' />,
      
    },{
      name:"candidat",
      selector:row=>row.name,
      sortable:true
    },{
      name:"Email",
      selector:row=>row.email,
      sortable:true
    },{
      name:"Téléphone",
      selector:row=>row.tel,
      sortable:true
    },{
      name:"Rôle",
      selector:row=>row.role, 
      sortable:true
    },{
      name:"spécialité",
      selector:row=>row.specialite,
      sortable:true
    },{
      name: 'Actions',
      cell: row => (
        <div>
          <button onClick={() => handleDelete(row.id)} className="delete"><MdDelete /></button>
          <Link to={`/EditEmployee/`+row.id} className="edit"><MdEdit /></Link>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    }
  ]
  const [data, setData] = useState([])


  useEffect(()=> {
    axios.get('http://localhost:8081/getEmployee')
    .then(res => {
     
        setData(res.data.Result)
     
        setFilterData(res.data.Result)
    })
    .catch(err => console.log(err));
  }, [])

  const handleDelete = (id) => {
    if(window.confirm("êtes vous sure de supprimer ce employé?")){
      axios.delete('http://localhost:8081/delete/'+id)
      .then(res => {
        if(res.data.Status === "Success") {
          window.location.reload(true);
        }
      })
      .catch(err => console.log(err));
    }
    }
   

  const [filterData,setFilterData]=useState([]);
  const handleFilter = (event) =>{
    const newData = filterData.filter(row => row.name.toLowerCase().includes(event.target.value.toLowerCase()))
    setData(newData);
  }


  
const [currentPage, setCurrentPage] = useState(1)
const RecordPage=15;
const lastIndex=currentPage * RecordPage;
const firstIndex= lastIndex - RecordPage;
const records= data.slice(firstIndex, lastIndex);
const npage=Math.ceil(data.length / RecordPage);
const numbers = [...Array(npage + 1).keys()].slice(1);
function prePage(){

  if(prePage !== 1){
    setCurrentPage(currentPage - 1)
  }
  if(currentPage === 1){
    setCurrentPage(currentPage)
  }
}
function NextPage(){

  if(NextPage !== npage){
    setCurrentPage(currentPage + 1)
  }
  if(currentPage === npage){
    setCurrentPage(currentPage)
  }
}
function changeCPage(id){
  setCurrentPage(id)

}
const [show, setShow] = useState(false);
const [showE, setShowE] = useState(false);
    
    const handleShow = () => setShow(true);
    const handleShowE = () => setShowE(true);
    const handleClose = () => setShow(false);
    const handleCloseE = () => setShowE(false);

    useEffect(() => {
        handleClose()
      }, [employee])
      useEffect(() => {
        handleCloseE()
      }, [employee])
  return (
   /* <div className='px-5 py-3'>
      
      <Link to="/create" className='btn btn-success'>Add Employee</Link>
      <div className='mt-3'>
        <table className='table'>
          <thead>
            <tr>
            <th></th>  
              <th>candidat</th> 
              <th>Email</th>
              <th>telephone</th>
              <th>role</th>
              <th>specialite</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((employee, index) => {
              return <tr key={index}>
                  <td><img src={`http://localhost:8081/images/`+employee.image} class="imageemp" /> </td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.tel}</td>
                  <td>{employee.role}</td>
                  <td>{employee.specialite}</td>
                  <td>
                    <Link to={`/employeeEdit/`+employee.id} className='btn btn-primary btn-sm me-2'>edit</Link>
                    <button onClick={e => handleDelete(employee.id)} className='btn btn-sm btn-danger'>delete</button>
                  </td>
              </tr>
            })}
          </tbody>
        </table>
      </div>
    </div>*/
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
<div class="search-container">
 
   <input type='text' placeholder='recherche...' onChange={handleFilter} style={{padding:'6px 10px'}}></input>
 
</div>

    <DataTable columns={column} data={records} customStyles={customStyles} pagination selectableRows>
      
    </DataTable>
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

    <Modal show={showE} onHide={handleCloseE}>
      <Modal.Header closeButton>
        <Modal.Title>Edit Employee</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <EditEmployee employee={employee} />
      </Modal.Body>
    </Modal>
    </>
  )
}

export default Employee