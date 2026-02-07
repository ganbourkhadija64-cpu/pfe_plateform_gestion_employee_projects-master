import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Employeepage from './Employeepage';


function Tasks({ tache }) {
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
     <Employeepage/>
      <div>
        <div>
          <h4  style={{textAlign:'center' , marginTop:'2%' ,color:'#a2a8d3'}}>les membres d'équipe</h4>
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
        {tache.name} à réaliser par <b>{tache.employee_name}</b><b style={{position:'absolute', left:'45%' , color:'#a393eb'}}>{tache.etat}</b>
      </label>
     </div>
                ))) : (
                  <p>auncune tache trouvée</p>
                )}
            </div>

            <div style={{ border: '1px solid light-gray', borderRadius: '2%',padding:'-1%', boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)', width: '35%', position: 'absolute', left: '62%' ,top:'45%' , marginTop:'2%'}}>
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
        <div style={{marginTop: '5%'}}>
        <h4 style={{marginLeft:'2%' , marginTop:'1%' ,color:'#a2a8d3'}}>La progression du projet</h4>
        <div style={{ border: '1px solid light-gray', borderRadius: '2%', boxShadow: '2px 7px 5px 4px rgba(0, 0, 0.25, 0.25)', width: '95%', marginLeft: '25px', display: 'flex' }}>
  <div style={{ width: '100%', backgroundColor: 'lightgray' }}>
    <div style={{ width: `${progress}%`, backgroundColor: 'green', height: '100%' }}></div>
  </div>
  <b>{`${progress}%`}</b>
</div>
</div>
      </div>
    </>
  );
}

export default Tasks;

