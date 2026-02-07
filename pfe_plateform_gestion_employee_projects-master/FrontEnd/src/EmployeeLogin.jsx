import React, { useState } from 'react'
import './style.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function EmployeeLogin() {
    const [values, setValues] = useState({
        email: '',
        password: ''
    })
    axios.defaults.withCredentials = true;
    const navigate = useNavigate()
    axios.defaults.withCredentials = true;
    const [error, setError] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault();
        axios.post('http://localhost:8081/employeelogin', values)
        .then(res => {
            if(res.data.Status === 'Success') {
                const id = res.data.id;
                navigate('/Projetemployee');
            } else {
                setError(res.data.Error);
            }
        })
        .catch(err => console.log(err));
    }

    return (
        <div className='d-flex justify-content-center align-items-center vh-100 loginPage'>
    
      <div className='loginForm'>

          <div className='text-danger'>
              {error && error}
          </div>
          <img src="images/logoS.jpg"  class="img-fluid rounded-circle mx-auto d-block image" />
         
          <h2>    Bienvenue à Meknes Chrono 👋</h2>
          <div style={{display:'flex'}}>
          <button type="button" className='admin1' onClick={e => navigate('/login')}>Admin</button>
      <button type="button" className='employe' onClick={e => navigate('/employeeLogin')}>Employé</button>
      </div>
          <form onSubmit={handleSubmit}>
              <div class="input-group mb-3 mt-3">
  <span class="input-group-text"><i class="bi bi-envelope-fill"></i></span>
  <input type="email" class="form-control" name='email'  placeholder="Enter email" aria-label="Enter email" aria-describedby="basic-addon1" onChange={e => setValues({...values, email: e.target.value})} className='form-control rounded-0' autoComplete='off'/>
</div>


<div class="input-group mb-3">
  <span class="input-group-text"><i class="bi bi-lock"></i></span>
  <input type="password" class="form-control" placeholder="Password" aria-label="Password" aria-describedby="basic-addon1" name='password'
                    onChange={e => setValues({...values, password: e.target.value})} className='form-control rounded-0' />
</div>
              
              <button type='submit' className='btn btn-warning w-100 rounded-0 button-30" ' style={{marginLeft:'0%'}}> Log in</button>
            
          </form>
      </div>
  </div>
    )
}

export default EmployeeLogin