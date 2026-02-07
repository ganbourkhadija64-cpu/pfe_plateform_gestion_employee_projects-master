import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { faUserGraduate } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserShield } from '@fortawesome/free-solid-svg-icons';
import { faUserTie } from '@fortawesome/free-solid-svg-icons';
import { faProjectDiagram } from '@fortawesome/free-solid-svg-icons';
import { LineChart, Legend,Line, XAxis, YAxis,PieChart, Pie, Cell, Tooltip } from "recharts";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042','purple'];
function Home() {
  const [adminCount, setAdminCount] = useState()
  const [employeeCount, setEmployeeCount] = useState()
  const [stagiaireCount, setStagiaireCount] = useState()
  const [projetCount, setProjetCount] = useState()
  const [salary, setSalary] = useState()

  const [data, setData] = useState([]);
  const [dataC, setDataC] = useState([]);
  const [dataP, setDataP] = useState([]);





  useEffect(() => {
      axios.get('http://localhost:8081/projectstatus')
          .then(res => setDataP(res.data))
          .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    axios.get("http://localhost:8081/count-by-month")
      .then(res => {
        setData(res.data);
      })
      .catch(err => console.log(err));
  }, []);
  useEffect(() => {
    axios.get('http://localhost:8081/categories')
      .then(res => {
        setDataC(res.data);
      })
      .catch(err => console.log(err));
  }, []);
  useEffect(() => {
    axios.get('http://localhost:8081/adminCount')
		.then(res => {
			setAdminCount(res.data[0].admin)
		}).catch(err => console.log(err));

    axios.get('http://localhost:8081/employeeCount')
		.then(res => {
			setEmployeeCount(res.data[0].employee)
		}).catch(err => console.log(err));

    axios.get('http://localhost:8081/stagiaireCount')
		.then(res => {
			setStagiaireCount(res.data[0].stagiaire)
		}).catch(err => console.log(err));

    axios.get('http://localhost:8081/projetCount')
		.then(res => {
			setProjetCount(res.data[0].projet)
		}).catch(err => console.log(err));


    axios.get('http://localhost:8081/salary')
		.then(res => {
			setSalary(res.data[0].sumOfSalary)
		}).catch(err => console.log(err));

  } , [])
  return (
    
    <div>
      <div style={{ display: "flex",justifyContent: "space-around",alignItems: "center", padding: "20px"}}>
        <div style={{width:"250px",border:"2px solid green",height:"110px",textAlign:"center",boxShadow: ' 7px 5px 7px rgba(0, 0, 0, 0.25)'}}>
         
          <div style={{display: "flex",justifyContent: "space-around",alignItems: "center", paddingTop: "38px"}} >
          <FontAwesomeIcon icon={faUserShield} style={{color:"green",fontSize:"30px",paddingLeft:"2px"}}/>
            <h5>{adminCount} admin</h5>
          </div>
        </div>
        <div style={{width:"250px",border:"2px solid blue",height:"110px",justifyContent:"center" ,boxShadow: ' 7px 5px 7px rgba(0, 0, 0, 0.25)'}}>
        <div style={{width:"10px",backgroundColor:"blue"}}></div>
          <div style={{display: "flex",justifyContent: "space-around",alignItems: "center", paddingTop: "38px"}}>
            
          <FontAwesomeIcon icon={faUserTie} style={{color:"blue",fontSize:"30px",paddingLeft:"2px"}}/>
            <h5>{employeeCount} employée</h5>
          </div>
        </div>
        <div style={{width:"250px",border:"2px solid purple",height:"110px",justifyContent:"center" ,boxShadow: ' 7px 5px 7px rgba(0, 0, 0, 0.25)'}}>
      
          <div style={{display: "flex",justifyContent: "space-around",alignItems: "center", paddingTop: "38px"}}>
          <FontAwesomeIcon icon={faUserGraduate} style={{color:"purple",fontSize:"30px",paddingLeft:"2px"}}/>
            <h5 style={{paddingRight:"5px"}}>{stagiaireCount} stagiaire</h5>
          </div>
        </div>
        <div style={{width:"250px",border:"2px solid orange",height:"110px",justifyContent:"center" ,boxShadow: ' 7px 5px 7px rgba(0, 0, 0, 0.25)'}}>
      
          <div style={{display: "flex",justifyContent: "space-around",alignItems: "center", paddingTop: "38px"}}>
          <FontAwesomeIcon icon={faProjectDiagram} style={{color:"orange",fontSize:"30px",paddingLeft:"2px"}}/>
            <h5> {projetCount} projets</h5>
          </div>
        </div>
        
      </div>
      <div style={{ display: "flex",justifyContent: "space-around"}}>
      
      <LineChart width={600} height={300} data={data} style={{boxShadow: ' 7px 5px 7px rgba(0, 0, 0, 0.25)'}}>
      <XAxis dataKey="month" label={{ value: 'Mois', position: 'insideBottomRight' }} />
      <YAxis label={{ value: 'Nombres des projets', angle: -90, position: 'Left' }}/>
      
      <Tooltip />
   
      <Line type="monotone" dataKey="count" stroke="#8884d8" />
    </LineChart>

    <div>
  {dataC.length > 0 ?
    <PieChart width={350} height={350} >
      
      <Pie data={dataC} dataKey="percentage" nameKey="category" cx="50%" cy="50%" outerRadius={150} fill="#8884d8">
        
        {dataC.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart> :
    <p>No data to display.</p>
  }
  
</div>

    </div>
    <div style={{display: "flex"}}>
   
   
    <div className="status-bars" style={{boxShadow: ' 7px 5px 7px rgba(0, 0, 0, 0.25)' , width:"52%" , marginLeft:"4rem" , marginTop:'-3%'}}>
      <h5 style={{fontWeight:'bold'}}>la progression des projets</h5>
            {dataP.map(item => (
                <div key={item.etat} className={`status-bar ${item.etat}`} style={{paddingLeft:"80px" ,paddingTop:"0px"}}>
                   <div style={{display: "flex",justifyContent: "space-around", color:'purple', 'font': 'italic bold 14px/1.5 Helvetica, sans-serif'}}>
                   <span >{item.etat}</span>
                   <span >{item.percentage}%</span>
                   </div>
                    <div style={{ width: `${item.percentage}%`, backgroundColor: 'blue', height: '7px' }}>
                    
                    </div>
                </div>
            ))}
        </div>
        <div style={{marginTop:"20px"}}>
          
    <span style={{marginLeft:"90px" , fontStyle:"italic" , fontWeight:'bold' , border:"1px solid" ,padding:"10px"}}>le pourcentage des catégories des projets </span>
    </div>
        </div>
    
      {/*
      <div class="btn-group btn-group-lg mt-3 ms-5">
      <button type="button" class="btn btn-outline-secondary btn-lg border border-0" onClick={e => navigate('./admincarte')}>Admins</button>
      <button type="button" class="btn btn-outline-secondary btn-lg border border-0">Employés</button>
      <button type="button" class="btn btn-outline-secondary btn-lg border border-0">Stagiaires</button>
      <button type="button" class="btn btn-outline-secondary btn-lg border border-0">Projets</button>
    </div>
    <hr></hr>
  */}

      


      {/* List of admin 
      <div className='mt-4 px-5 pt-3'>
        <h3>List of Admins</h3>
        <table className='table'>
          <thead>
            <tr>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Admin</td>
              <td>Admin</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      */}

      
      
    </div>
  )
}

export default Home