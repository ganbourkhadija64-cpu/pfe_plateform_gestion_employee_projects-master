import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams,useLocation } from 'react-router-dom';
import { Form, Button } from "react-bootstrap"
import { Link } from 'react-router-dom';
const Edittache= () => {
	const [data, setData] = useState({
		name: '',
		description: '',
		etat: '',
		employee_name:'',
		id_project:''
		
	})
	const [employee, setEmployee] = useState('');
	useEffect(() => {
		axios.get(`http://localhost:8081/employeeprojet/${id}`)
		  .then(res => {
			setEmployee(res.data.Result);
		  })
		  .catch(err => console.log(err));
	  }, []);
	const navigate = useNavigate()
	
	const {id} = useParams();

	useEffect(()=> {
		axios.get(`http://localhost:8081/tachedetail/${id}`)
		.then(res => {
		 
		  setData(res.data.Result)
			})
		.catch(err => console.log(err));
	  }, [])
	

	const handleSubmit = (event) => {
		event.preventDefault();
		axios.put(`http://localhost:8081/updatetache/${id}`, data)
		.then(res => {
			if(res.data.Status === "Success") {
				navigate('/projetdetail')
			}
		})
		.catch(err => console.log(err));
	}
	return (

<div>
			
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

	<Button variant="success" style={{width:"120px" , marginLeft:"320px"}} type="submit" onClick={handleSubmit} block>
   modifier
</Button>
	
</Form>
</div>

	)
}

export default Edittache