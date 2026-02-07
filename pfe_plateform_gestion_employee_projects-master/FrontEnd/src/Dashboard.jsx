import React, { useEffect, useState } from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './style.css';

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const handleLogout = () => {
    axios.get('http://localhost:8081/logout')
      .then(res => {
        if(res.data.Status==="Success"){
          navigate('/login');
        }
        else{
          alert('problème en deconnection')
        }
      })
      .catch(err => console.log(err));
  }


  const [name, setName] = useState([])
  const [auth , setAuth] = useState(false)
  const [error, setError]=useState('')
  useEffect(()=> {
      axios.get('http://localhost:8081')
      .then(res => {
        if(res.data.Status==="Success"){
          setAuth(true)
          setName(res.data.name);
        }
        else{
            setError(res.data.Error);
        }
      })
      .catch(err => console.log(err));
  })
  return (
    <div className="container-fluid">
      <div className="row flex-nowrap">
        <div className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 backC ">
          <div className="d-flex flex-column align-items-center align-items-sm-start px-3 pt-2 text-black min-vh-100">
            <img src="public/images/logoS.jpg" style={{ width: '90px', height: '90px', borderRadius: '50%', marginLeft: '40px' }} />
            <hr style={{ width: '85%', marginLeft: '10px' }} />
            <ul className="nav nav-pills flex-column mb-sm-auto mb-0 align-items-center align-items-sm-start" style={{ marginTop: '-5%' , fontSize:'15px'}} id="menu">
              <li className='link'>
                <NavLink to="/" className="nav-link text-black px-0 align-middle" activeClassName="active">
                  <i className="fs-4 bi-speedometer2"></i> <span className="ms-1 d-none d-sm-inline" style={{ fontWeight: 'bold' }}>Dashboard</span>
                </NavLink>
              </li>
              <li className='link'>
                <NavLink to="Profile" className="nav-link px-0 align-middle text-black" activeClassName="active">
                  <i className="fs-4 bi-person"></i> <span className="ms-1 d-none d-sm-inline" style={{ fontWeight: 'bold' }}>Profile</span>
                </NavLink>
              </li>
              <li className='link'>
                <NavLink to="/Admins" className="nav-link px-0 align-middle text-black" activeClassName="active">
                  <i className="fs-4 bi-gear"></i> <span className="ms-1 d-none d-sm-inline" style={{ fontWeight: 'bold' }}>Admins</span>
                </NavLink>
              </li>
              <li className='link'>
                <NavLink to="/employee" className="nav-link px-0 align-middle text-black" activeClassName="active">
                  <i className="fs-4 bi-people"></i> <span className="ms-1 d-none d-sm-inline" style={{ fontWeight: 'bold' }}>Employees</span>
                </NavLink>
              </li>
              <li className='link'>
                <NavLink to="/ProjectCard" className="nav-link px-0 align-middle text-black" activeClassName="active">
                  <i className="fs-4 bi-folder2"></i> <span className="ms-1 d-none d-sm-inline" style={{ fontWeight: 'bold' }}>Projets</span>
                </NavLink>
              </li>
              <li className='link'>
                <NavLink to="/Calendar" className="nav-link px-0 align-middle text-black" activeClassName="active">
                  <i className="fs-4 bi-calendar3"></i> <span className="ms-1 d-none d-sm-inline" style={{ fontWeight: 'bold' }}>calendar</span>
                </NavLink>
              </li>
              <li className='link'>
                <NavLink to="/Announce" className="nav-link px-0 align-middle text-black" activeClassName="active">
                  <i className="fs-4 bi-bell"></i> <span className="ms-1 d-none d-sm-inline" style={{ fontWeight: 'bold' }}>Announces</span>
                </NavLink>
              </li>
              <li className='link'>
                <NavLink to="/Demande_conge" className="nav-link px-0 align-middle text-black" activeClassName="active">
                  <i className="fs-4 bi-calendar-plus"></i> <span className="ms-1 d-none d-sm-inline" style={{ fontWeight: 'bold' }}>Demandes congés</span>
                </NavLink>
              </li>
              <li className='link'>
                <NavLink to="/Message" className="nav-link px-0 align-middle text-black" activeClassName="active">
                  <i className="fs-4 bi-envelope"></i> <span className="ms-1 d-none d-sm-inline" style={{ fontWeight: 'bold' }}>Message</span>
                </NavLink>
              </li>
              <li onClick={handleLogout}>
                <a href="#" className="nav-link px-0 align-middle text-black">
                  <i className="fs-4 bi-power"></i> <span className="ms-1 d-none d-sm-inline" style={{ fontWeight: 'bold' }}>Déconnecter</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="col p-0 m-0">
          <div className="p-2 d-flex justify-content-left shadow">
            <h4 className="h4">Meknes Chrono</h4>
            <div style={{ display: 'flex', justifyContent: 'left', marginTop: '1%' }}>
              <img src="public/images/person.jpg" style={{ width: '50px', height: '40px', borderRadius: '50%', marginTop: '-8px', marginLeft: '45rem' }} />
              <h6 style={{ marginLeft: '10px' }}>{name}</h6>
            </div>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
