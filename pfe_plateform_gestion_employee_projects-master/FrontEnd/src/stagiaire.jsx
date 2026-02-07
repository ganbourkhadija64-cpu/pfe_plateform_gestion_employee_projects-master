import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Stagiaire() {
  const [data, setData] = useState([])

  useEffect(()=> {
    axios.get('http://localhost:8081/getStagiaire')
    .then(res => {
      if(res.data.Status === "Success") {
        setData(res.data.Result);
      } else {
        alert("Error")
      }
    })
    .catch(err => console.log(err));
  }, [])

  const handleDelete = (id) => {
    axios.delete('http://localhost:8081/deleteS/'+id)
    .then(res => {
      if(res.data.Status === "Success") {
        window.location.reload(true);
      } else {
        alert("Error")
      }
    })
    .catch(err => console.log(err));
  }

  return (
    <div className='px-5 py-3'>
      
      <Link to="/createS" className='btn btn-success'>Add Stagiaire</Link>
      <div className='mt-3'>
        <table className='table'>
          <thead>
            <tr>
              <th>Name</th>
              <th>Image</th>
              <th>Email</th>
              <th>telephone</th>
              <th>Encadrant</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((stagiaire, index) => {
              return <tr key={index}>
                  <td>{stagiaire.name}</td>
                  <td><img src='images/m5logo.jpg' class="w-25" /> </td>
                  <td>{stagiaire.email}</td>
                  <td>{stagiaire.tel}</td>
                  <td>{stagiaire.encadrant}</td>
                  <td>
                    <Link to={`/stagiaireEdit/`+stagiaire.id} className='btn btn-primary btn-sm me-2'>edit</Link>
                    <button onClick={e => handleDelete(stagiaire.id)} className='btn btn-sm btn-danger'>delete</button>
                  </td>
              </tr>
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Stagiaire