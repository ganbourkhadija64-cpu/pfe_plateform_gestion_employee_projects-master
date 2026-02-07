import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './style.css'
export default function Admincarte(){

    const [data, setData] = useState([])

  useEffect(()=> {
    axios.get('http://localhost:8081/getAdmin')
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
    axios.delete('http://localhost:8081/deleteA/'+id)
    .then(res => {
      if(res.data.Status === "Success") {
        window.location.reload(true);
      } else {
        alert("Error")
      }
    })
    .catch(err => console.log(err));
  }
    return(
        <div className='card'>
              {data.map((admin, index) => {
              return <tr key={index}>
                  <td>{admin.name}</td>
                  <td><img src='images/m5logo.jpg' class="w-25" /> </td>
                  <td>{admin.email}</td>
                  <td>{admin.tel}</td>
                  <td>{admin.salary}</td>
                  <td>
                    <Link to={`/adminEdit/`+admin.id} className='btn btn-primary btn-sm me-2'>edit</Link>
                    <button onClick={e => handleDelete(admin.id)} className='btn btn-sm btn-danger'>delete</button>
                  </td>
              </tr>
            })}
        </div>
       
    )
}