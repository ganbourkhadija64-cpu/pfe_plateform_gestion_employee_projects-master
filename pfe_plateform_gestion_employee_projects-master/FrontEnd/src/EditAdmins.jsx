import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { Form, Button } from "react-bootstrap"
import './Detailemployees.css';
import { Link } from 'react-router-dom';
function EditAdmins() {
	const [data, setData] = useState({
		name: '',
		tel:'',
		email: '',
		password:'',
		salary: '',
		description:'',
		role:'',
		specialite:'',
		date: ''
	})
	const navigate = useNavigate()
	
	const {id} = useParams();

	useEffect(()=> {
		axios.get('http://localhost:8081/getA/'+id)
		.then(res => {
			setData({...data, name: res.data.Result[0].name,
				tel: res.data.Result[0].tel,
				email: res.data.Result[0].email,
				password:res.data.Result[0].password,
				salary: res.data.Result[0].salary,
				address: res.data.Result[0].address,
				description: res.data.Result[0].description,
				role : res.data.Result[0].role,
				specialite:res.data.Result[0].specialite,
                date: res.data.Result[0].date
	

			})
		})
		.catch(err =>console.log(err));
	}, [])

	const handleSubmit = (event) => {
		event.preventDefault();
		axios.put('http://localhost:8081/updateA/'+id, data)
		.then(res => {
			if(res.data.Status === "Success") {
				navigate('/admins')
			}
		})
		.catch(err => console.log(err));
	}
  return (
		<div>
			<h4 style={{textAlign:'center' , marginTop:'1%' ,color:'#a2a8d3'}}>Modifier les informations de l'{data.role} {data.name}</h4>
			<Form  onSubmit={handleSubmit} style={{width:'50%', marginLeft:'25%' , marginTop:'2%' ,borderRadius:'2%', boxShadow:'4px 3px 5px 6px rgba(0, 0, 0, 0.1)'}}>
			<Form.Group style={{padding:"10px"}}>
			
					
					<Form.Control style={{width:'90%' , marginLeft:'5%' }} type="text" class="form-control" id="inputName" placeholder='Enter Name' autoComplete='off' onChange={e => setData({...data, name: e.target.value})}
					name='name' value={data.name} />
				
				</Form.Group>
				
				<Form.Group style={{paddingBottom:"10px"}}>
					<Form.Control style={{width:'90%' , marginLeft:'5%' }} type="text" class="form-control" id="inputTel4" placeholder='Enter le numéro du téléphone' autoComplete='off' onChange={e => setData({...data, tel: e.target.value})}
					name='tel' value={data.tel}/>
				</Form.Group>	
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control style={{width:'90%' , marginLeft:'5%' }} type="email" class="form-control" id="inputEmail4" placeholder='Enter Email' autoComplete='off' onChange={e => setData({...data, email: e.target.value})}
					name='email' value={data.email}/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>

					<Form.Control style={{width:'90%' , marginLeft:'5%' }} type="password" class="form-control" id="inputPassword4" placeholder='Enter Password' onChange={e => setData({...data, password: e.target.value})}
					name='password' value={data.password}/>
				</Form.Group>

				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control style={{width:'90%' , marginLeft:'5%' }} type="text" class="form-control" id="inputAddress" placeholder="Enter Address" autoComplete='off' onChange={e => setData({...data, address: e.target.value})}
					name='address' value={data.address}/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control style={{width:'90%' , marginLeft:'5%' }} type="text" class="form-control" id="inputSalary" placeholder="Enter Salary" autoComplete='off' onChange={e => setData({...data, salary: e.target.value})}
					name='salary' value={data.salary}/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control style={{width:'90%' , marginLeft:'5%' }} type="date" class="form-control" id="inputDate" placeholder="Enter date de debut d'emploi" autoComplete='off' onChange={e => setData({...data, date: e.target.value})}
					name='date' value={data.date}/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<textarea style={{width:'90%' , marginLeft:'5%' }} type="text" class="form-control" id="inputDesc4" placeholder='Enter Description' autoComplete='off' onChange={e => setData({...data, description: e.target.value})}
					name='description' value={data.description}/>
				</Form.Group>
				
				<Form.Group style={{paddingBottom:"10px"}}>

					<Form.Control style={{width:'90%' , marginLeft:'5%' }} type="text" class="form-control" id="inputRole" placeholder="enter role" autoComplete='off' onChange={e => setData({...data, role: e.target.value})}
					name='role' value={data.role}/>
				</Form.Group>
				<Form.Group style={{paddingBottom:"10px"}}>
					
					<Form.Control style={{width:'90%' , marginLeft:'5%' }} type="text" class="form-control" id="inputSpecialte4" placeholder='Enter Spécialté' autoComplete='off' onChange={e => setData({...data, specialite: e.target.value})}
					name='specialite' value={data.specialite}/>
				</Form.Group>
			
				<Button variant="success" className='button4' style={{width:'150px' , right:'29%'}}  type="submit" block>
               modifier
            </Button>
            <Link to={'/admins'} ><Button variant="success" type="submit" className='button4' style={{width:'150px'}} >
          go back
        </Button></Link>
			</Form>
		</div>
  )
}

export default EditAdmins