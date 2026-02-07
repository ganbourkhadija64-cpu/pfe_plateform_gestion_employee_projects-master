import React from 'react'
import { useNavigate } from 'react-router-dom'
import './style.css'
function Start() {
    const navigate = useNavigate()
  return (
    <div style={{backgroundColor:'white'}}>
      <div class="col p-0 m-0">
					<div className='p-2 d-flex justify-content-left shadow' style={{backgroundColor:'#e9ecfa',marginTop:'5px',boxShadow: '5px 5px 5px 4px rgba(0.25, 0.5, 0, 0.5)'}} >
          <img src='images/logoS.jpg' style={{marginLeft:'5%', width:'60px' , height:'60px' , borderRadius:'50%',marginTop:'5px' }}/>
					<h4 style={{marginTop:'15px'}} className='h4'> Meknes Chrono</h4>	
            
						<div style={{display:'flex',justifyContent:'left' , marginTop:'0%' ,marginLeft:'51rem'}}>
          <button class="button-66" role="button"  onClick={e => navigate('/employeeLogin')}>Se connecter</button>


						</div>

          
					</div>
          </div>
<div style={{display:'flex'}}>
          <div>
          <div className='div'>
            <h5 className='titre'>Gestion des projets et des employés de la sociéte Meknes Chrono , votre spécialiste en <span class="underlined underline-clip">Chronotachygraphe</span>  pour l’installation , la vérification   après installation et la vérification périodique de votre véhicules.</h5>
          </div>
          
           <div>
            
           <button class="start" role="button"  onClick={e => navigate('/employeeLogin')}>commencer</button>
           </div>
        </div>
        <div style={{marginTop:'9%' , width:'2500px'}}>
            <img src='images/projet.png'/>
          </div>
</div>
        </div>
  )
}

export default Start