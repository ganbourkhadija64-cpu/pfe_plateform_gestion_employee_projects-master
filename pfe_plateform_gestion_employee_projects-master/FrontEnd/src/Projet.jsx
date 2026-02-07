import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Projet() {
  const [data, setData] = useState([])

  useEffect(()=> {
    axios.get('http://localhost:8081/getProjet')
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
    axios.delete('http://localhost:8081/deleteP/'+id)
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
      
      <Link to="/createP" className='btn btn-success'>Add Projet</Link>
      <div className='mt-3'>
        <table className='table'>
          <thead>
            <tr>
              <th>Nom_projet</th>
              <th>Chef_projet</th>
              <th>Membres_équipe</th>
              <th>Sujet de projet </th>
              <th>date de début</th>
              <th>date de fin</th>
            </tr>
          </thead>
          <tbody>
            {data.map((projet, index) => {
              return <tr key={index}>
                  <td>{projet.nom_projet}</td>
                  <td>{projet.chef_projet}</td>
                  <td>{projet.membres_equipe}</td>
                  <td>{projet.sujet_projet}</td>
                  <td>{projet.dateD}</td>
                  <td>{projet.dateF}</td>
                  <td>
                    <Link to={`/projetEdit/`+projet.id} className='btn btn-primary btn-sm me-2'>edit</Link>
                    <button onClick={e => handleDelete(projet.id)} className='btn btn-sm btn-danger'>delete</button>
                  </td>
              </tr>
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Projet