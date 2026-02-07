import React from 'react'
import Login from './login'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Dashboard from './Dashboard'
import Employee from './Employee'
import Profile from './Profile'
import Home from './Home'
import AddEmployee from './AddEmployee'
import EditEmployee from './EditEmployee'
import Start from './Start'
import EmployeeDetail from './EmployeeDetail'
import EmployeeLogin from './EmployeeLogin'
import Stagiaire from './stagiaire'
import AddStagiaire from './addStagiaire'
import EditStagiaires from './EditStagiaires'
import Admins from './Admins'
import AddAdmins from './AddAdmins'
import EditAdmins from './EditAdmins'
import Projet from './Projet'
import AddProjet from './AddProjet'
import EditProjet from './EditProjet'
import Admincarte from './admincarte'
import App2 from './App2'
import Calendar from "./Calendar";
import ProjectCard from "./ProjectCard";
import AdminCard from "./AdminCard";
import EmployeeCard from "./EmployeeCard";
import ProjetDetail from "./ProjetDetail"
import Announce from'./Announce';
import AddAnnounce from './AddAnnounce'
import EditAnnounce from './EditAnnounce'
import AnnounceDetail from './AnnounceDetail'
import Demande_conge from './Demande_conge'
import Conge_detail from './Conge_detail'
import Accueil from './Accueil'
import Employeepage from './Employeepage'
import AnnounceEmp from './AnnounceEmp'
import Contact from './Contact'
import Projetemployee from './Projetemployee'
import Demande from './Demande'
import Message from './Message'
import MessageDetail from './MessageDetail'
import Detailemployees from './Detailemployees'
import Detailadmins from './Detailadmins'
import Seedemande from './Seedemande'
import Detailan from './Detailan'
import Demandedetail from './Demandedetail'
import Edittache from './Edittache'
import Tasks from './Tasks'
function App() {
  return (
    <BrowserRouter>
    <Routes>
    <Route path='/login' element={<Login />}></Route>
    <Route path='/employeeLogin' element={<EmployeeLogin />}></Route>
      <Route path='/' element={<Dashboard />}>
        <Route path='' element={<Home />}></Route>
        <Route path='/employee' element={<Employee />}></Route>
        <Route path='/profile' element={<Profile />}></Route>
        <Route path='/create' element={<AddEmployee />}></Route>
        <Route path='/App2' element={<App2/>}></Route>
        <Route path='/Calendar' element={<Calendar/>}></Route>
        <Route path='/EditEmployee/:id' element={<EditEmployee />}></Route>
        <Route path='/stagiaire' element={<Stagiaire />}></Route>
        <Route path='/createS' element={<AddStagiaire />}></Route>
        <Route path='/stagiaireEdit/:id' element={<EditStagiaires />}></Route>
        <Route path='/admins' element={<Admins />}></Route>
        <Route path='/admincarte' element={<Admincarte/>}></Route>
        <Route path='/createA' element={<AddAdmins />}></Route>
        <Route path='/adminEdit/:id' element={<EditAdmins />}></Route>
        <Route path='/Projet' element={<Projet />}></Route>
        <Route path='/ProjectCard' element={<ProjectCard />}></Route>
        <Route path='/projetdetail/:id' element={<ProjetDetail />}></Route>
        <Route path='/EmployeeCard' element={<EmployeeCard />}></Route>
        <Route path='/AdminCard' element={<AdminCard />}></Route>
        <Route path='/Announce' element={<Announce />}></Route>
        <Route path='/Demande_conge' element={<Demande_conge />}></Route>
        <Route path='/AddAnnounce' element={<AddAnnounce />}></Route>
        <Route path='/EditAnnounce/:id' element={<EditAnnounce />}></Route>
        <Route path='/announcedetail/:id' element={<AnnounceDetail />}></Route>
        <Route path='/conge_detail/:id' element={<Conge_detail />}></Route>
        <Route path='/createP' element={<AddProjet />}></Route>
        <Route path='/createAn' element={<AddAnnounce />}></Route>
        <Route path='/editprojet/:id' element={<EditProjet />}></Route>
        <Route path='/edittache/:id' element={<Edittache />}></Route>
        <Route path='/Message' element={<Message />}></Route>
        <Route path='/messagedetail/:id' element={<MessageDetail />}></Route>
        <Route path='/detailemployees/:id' element={<Detailemployees />}></Route>
        <Route path='/detailadmins/:id' element={<Detailadmins />}></Route>

      </Route>
      <Route path='/start' element={<Start />}></Route>
      
      <Route path='/Employeepage' element={<Employeepage />}></Route>
      <Route path='/Contact' element={<Contact />}></Route>
      <Route path='/Projetemployee' element={<Projetemployee />}></Route>
      <Route path='/Demande' element={<Demande />}></Route>
      <Route path='/createCon' element={<Demande />}></Route>
      <Route path='/AnnounceEmp' element={<AnnounceEmp />}></Route>
      <Route path='/Seedemande' element={<Seedemande />}></Route>
      <Route path='/employeedetail' element={<EmployeeDetail />}></Route>
      <Route path='/detailan/:id' element={<Detailan />}></Route>
      <Route path='/demandedetail/:id' element={<Demandedetail />}></Route>
      <Route path='/tasks/:id' element={<Tasks />}></Route>
      <Route path='/Accueil' element={<Accueil />}></Route>
      
    </Routes>
    </BrowserRouter>
  )
}

export default App