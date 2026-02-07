import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Addtache from './Edittache';
import { Modal } from 'react-bootstrap';
import { Form, Button } from "react-bootstrap"
import { MdDelete, MdEdit } from 'react-icons/md';
function ProjetDetail({ tache }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [employee, setEmployee] = useState([]);
  const [taches, setTaches] = useState([]);
  const [progress, setProgress] = useState(0);
  const [projet, setProjet] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8081/projetdetail/${id}`)
      .then(res => {
        setProjet(res.data.Result);
      })
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    axios.get(`http://localhost:8081/employeeprojet/${id}`)
      .then(res => {
        setEmployee(res.data.Result);
      })
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    axios.get(`http://localhost:8081/employeetache/${id}`)
      .then(res => {
        setTaches(res.data.Result);
        const completedTasks = res.data.Result.filter(tache => tache.etat === 'terminé');
        const progressPercentage = (completedTasks.length / res.data.Result.length) * 100;
        setProgress(progressPercentage);
      })
      .catch(err => console.log(err));
  }, []);

  const [show, setShow] = useState(false);

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  useEffect(() => {
    handleClose();
  }, [tache]);

  const [showE, setShowE] = useState(false);

  const handleShowE = () => setShowE(true);
  const handleCloseE = () => setShowE(false);

  useEffect(() => {
    handleCloseE();
  }, [tache]);

  const handleTaskCompletion = (taskId, completed) => {
    // Update the task status in the database
    axios.put(`http://localhost:8081/updateTaskStatus/${taskId}`, { completed })
      .then(res => {
        // Update the task status in the state
        setTaches(prevTaches => prevTaches.map(tache => {
          if (tache.id === taskId) {
            return {
              ...tache,
              etat: completed ? 'terminé' : 'en cours',
            };
          }
          return tache;
          console.log(tache.etat)
        }));
      })
      .catch(err => console.log(err));
  };


  const [name, setName] = useState('');
	const [description, setDescription] = useState('');
	const [etat, setEtat] = useState('');
	const [employee_name, setEmployee_name] = useState('');
	const [id_project, setId_project] = useState('');
  
	const handleSubmit = (event) => {
	  event.preventDefault();
  
	  // Create an object with the form data
	  const formData = {
		name,
		description,
		etat,
		employee_name,
		id_project,
	  };
  
	  // Send the form data to the server
	  axios.post('http://localhost:8081/createtache', formData)
		.then((response) => {
		  console.log(response.data);
		  alert('inserted successfully')
		  // Clear the form fields after successful submission
		  setName('');
		  setDescription('');
		  setEtat('');
		  setEmployee_name('');
		  setId_project('');
		
		})
		.catch((error) => {
		  console.log(error);
		});
	};


  const handleTaskDeletion = (taskId) => {
    // Send a request to delete the task
    if(window.confirm("êtes vous sure de supprimer cette tâche?")){
    axios.delete(`http://localhost:8081/deletetache/${taskId}`)
    .then(res => {
      
        window.location.reload(true);
      
        setTaches(prevTaches => prevTaches.filter(tache => tache.id !== taskId));
        console.log(`Task with ID ${taskId} deleted successfully.`);
    })
      .catch(err => console.log(err));
  };
  
  }

	useEffect(()=> {
		axios.get(`http://localhost:8081/tachedetail/${id}`)
		.then(res => {
		 
		  setData(res.data.Result)
			})
		.catch(err => console.log(err));
	  }, [])
	

	const handleSubmitE = (event) => {
		event.preventDefault();
		axios.put(`http://localhost:8081/updatetache/${id}`, data)
		.then(res => {
			if(res.data.Status === "Success") {
				window.location.reload(true);
			}
		})
		.catch(err => console.log(err));
	}
  return (
    <>
      <div>
        <div>
          <button onClick={handleShow} className="nouveau-btn" style={{ marginLeft: '85%' }}>+ Nouveau</button>
        </div>
        <div>
          <h4  style={{textAlign:'center' , marginTop:'0%' ,color:'#a2a8d3'}}>les membres d'équipe</h4>
          <div style={{ border: '1px solid light-gray', borderRadius: '2%', boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)', width: '95%', marginLeft: '25px', display: 'flex' }}>
            {employee.length > 0 ? (
              employee.map(emp => (
                <div key={emp.id}>
                  <img src={'http://localhost:8081' + emp.image} style={{border:'2px solid #a2a8d3', margin: "10px", width: '60px', height: '60px', borderRadius: '50%', boxShadow: '2px 1px 7px 3px rgba(0, 0, 0.25, 0.25)' }} />
                </div>
              ))) : (
                <p>aucun employé trouvé</p>
              )}

          </div>
        </div>
        <div style={{  marginTop: '10px' }}>
          <div style={{ border: '1px solid light-gray', borderRadius: '2%', boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)', width: '50%',padding:'2%' , marginLeft: '25px' }}>
            <h4  style={{ marginTop:'1%' ,color:'#a2a8d3' ,marginLeft:'2px' ,paddingBottom:'5px'}}>Les tâches à réaliser</h4>
            <div style={{ marginTop: '5%', marginLeft: '3%' }}>
              {taches.length > 0 ? (
                taches.map(tache => (
                  <div key={tache.id} style={{display:'flex'}}>
      <label>
        <input
          type="checkbox"
          name={tache.id}
          checked={tache.etat === 'terminé'}
          onChange={(e) => handleTaskCompletion(tache.id, e.target.checked)}
        />
        {tache.name} à réaliser par <b>{tache.employee_name}</b>
      </label>
      <button onClick={() => handleTaskDeletion(tache.id)}><MdDelete style={{color:'red'}}/></button>
      <button onClick={() => handleShowE(tache.id)} ><MdEdit style={{color:'green'}}/></button> 
    </div>
                ))) : (
                  <p>auncune tache trouvée</p>
                )}
            </div>

            <div style={{ border: '1px solid light-gray', borderRadius: '2%',padding:'-1%', boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)', width: '35%', position: 'absolute', left: '62%' ,top:'38%'}}>
              <h4 style={{textAlign:'center' , marginTop:'1%' ,color:'#a2a8d3'}}>A propos de ce projet</h4>
              <h6 style={{textAlign:'center'}}>{projet.nom_projet}</h6>
              <h6 style={{textAlign:'center'}}>{projet.sujet_projet}</h6>
              <h6 style={{textAlign:'center'}}>{projet.category}</h6>
              <h6 style={{textAlign:'center'}}>{projet.etat}</h6>
              <h6 style={{textAlign:'center'}}>Du :{projet.dateD}</h6>
              <h6 style={{textAlign:'center'}}>Jusqua'à :{projet.dateF}</h6>
            </div>
          </div>
        </div>
        <div style={{marginTop: '7%'}}>
        <h4 style={{marginLeft:'2%' , marginTop:'1%' ,color:'#a2a8d3'}}>La progression du projet</h4>
        <div style={{ border: '1px solid light-gray', borderRadius: '2%', boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)', width: '95%', marginLeft: '25px', display: 'flex' }}>
  <div style={{ width: '100%', backgroundColor: 'lightgray' }}>
    <div style={{ width: `${progress}%`, backgroundColor: 'green', height: '100%' }}></div>
  </div>
  <b>{`${progress}%`}</b>
</div>
</div>
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            Ajouter tache
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          			
<Form  action='' method='post' >
<Form.Group style={{paddingBottom:"10px"}}>

		
		<Form.Control type="text" class="form-control" id="inputName_projet" placeholder='Enter le nom de la tache' autoComplete='off' onChange={(e) => setName(e.target.value)}
		name='name'/>
	
	</Form.Group>

	<Form.Group style={{paddingBottom:"10px"}}>
		
		<Form.Control type="text" class="form-control" id="inputcategory4" placeholder="Enter une description" autoComplete='off'
					name='description' onChange={(e) => setDescription(e.target.value)}/>
	</Form.Group>

			
	<Form.Group controlId="formField1" style={{paddingBottom:"10px"}}>
  <Form.Select onChange={(e) => setEtat(e.target.value)} name='etat' >
    <option value="a faire">à faire</option>
    <option value="en cours">En cours</option>
	<option value="terminé">Terminé</option>
  </Form.Select>
</Form.Group>


  <Form.Group style={{paddingBottom:"10px"}} controlId="formField1">
<Form.Select class="form-control" value={employee_name} name='employee_name' onChange={(e) => setEmployee_name(e.target.value)}  placeholder="Enter le nom de l'employee" >
  {employee.map(employee => (
    <option key={employee} value={employee.name}>
      {employee.name}
    </option>

  ))}
</Form.Select> 
</Form.Group>



	<Form.Group style={{paddingBottom:"10px"}}>
		
		<Form.Control type="number" class="form-control" id="inputDateD" placeholder="Enter le numero de ce projet " autoComplete='off'
					name='idproject' onChange={(e) => setId_project(e.target.value)}/>
	</Form.Group>

	<Button variant="success" style={{width:"120px" , marginLeft:"320px"}} type="submit" onClick={handleSubmit} block>
   Ajouter
</Button>
	
</Form>
        </Modal.Body>
      </Modal>

      <Modal show={showE} onHide={handleCloseE}>
        <Modal.Header closeButton>
          <Modal.Title>
            Modifier tache
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          			
        <Form  action='' method='post' >
<Form.Group style={{paddingBottom:"10px"}}>

		
		<Form.Control type="text" class="form-control" id="inputName_projet" placeholder='Enter le nom de la tache' autoComplete='off' onChange={e => setData({...data, name: e.target.value})} value={data.name}
		name='name'/>
	
	</Form.Group>

	<Form.Group style={{paddingBottom:"10px"}}>
		
		<Form.Control type="text" class="form-control" id="inputcategory4" placeholder="Enter une description" autoComplete='off'
					name='description' onChange={e => setData({...data, description: e.target.value})} value={data.description}/>
	</Form.Group>

			
	<Form.Group controlId="formField1" style={{paddingBottom:"10px"}}>
  <Form.Select onChange={e => setData({...data, etat: e.target.value})} value={data.etat} name='etat' >
    <option value="a faire">à faire</option>
    <option value="en cours">En cours</option>
	<option value="terminé">Terminé</option>
  </Form.Select>
</Form.Group>


<Form.Group style={{paddingBottom:"10px"}} controlId="formField1">
<Form.Select class="form-control" value={data.employee_name} name='employee_name' o onChange={e => setData({...data, employee_name: e.target.value})}  placeholder="Enter le nom de l'employee" >
  {employee.map(employee => (
    <option key={employee} value={employee.name}>
      {employee.name}
    </option>

  ))}
</Form.Select> 
</Form.Group>

	<Form.Group style={{paddingBottom:"10px"}}>
		
		<Form.Control type="number" class="form-control" id="inputDateD" placeholder="Enter le numero de ce projet " autoComplete='off'
					name='idproject' onChange={e => setData({...data, id_project: e.target.value})} value={data.id_project}/>
	</Form.Group>

	<Button variant="success" style={{width:"120px" , marginLeft:"320px"}} type="submit" onClick={handleSubmitE} block>
   modifier
</Button>
	
</Form>
	
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ProjetDetail;

