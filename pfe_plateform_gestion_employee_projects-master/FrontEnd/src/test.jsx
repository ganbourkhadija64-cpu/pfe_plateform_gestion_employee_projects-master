import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Table } from 'react-bootstrap';
import moment from 'moment';
import Image from 'react-bootstrap/Image';
import image from './test.jpg'

import './style.css'

import AdminNavbar from './AdminNavbar';
import { FaSearch } from 'react-icons/fa';
import { AiOutlineMenu } from 'react-icons/ai';
import './people.png'
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { Modal, Button, Form } from 'react-bootstrap';
function ListMenu(props) {
  const prj = JSON.parse(localStorage.getItem("projet"));
  // Affichage des informations de l'utilisateur
  let projet = prj._id
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [prix, setPrix] = useState("");
  const [image, setImage] = useState();
  const[id,setId]=useState();
  const status = {
    disponible: "disponible",
    non_disponible: "non disponible",
  };
  const [etat, setEtat] = useState("disponible");

  let [data, setData] = useState([])

  const [hidemenu, setHidemenu] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [showModalD, setShowModalD] = useState(false);
  const [showModalAdd, setShowModalAdd] = useState(false);

  const [categ, setCateg] = useState([]);
  const [categorie, setCategorie] = useState("");
  const handleChange = (event) => {
    setEtat(event.target.value);
  };


  const handleFileInputChange = (event) => {
    setImage(event.target.files[0]);
  };
  const handleCategorie = (event) => {
    setCategorie(event.target.value);
  };


  function handleHide() {
    if (hidemenu == 'hide') {
      setHidemenu('')
    }
    else if (hidemenu == '')
      setHidemenu('hide')
  }

  //fermer model add
  function handleCloseModalAdd() {
    setShowModalAdd(false)
  }
  //afficher model add
  function handleShowModalAdd() {
    axios.post("http://localhost:5001/api/categories/", { projet })
      .then((res) => {
        console.log(res.status);

        if (res.status === 404) {
          console.log("404");
        } else {
          console.log(res.data);
          const data = res.data;
          const categoryNames = data.map((category) => category.name);
          setCateg(categoryNames);
        }
        console.log(categ);
      }).then(() => { setShowModalAdd(true) }
      )
      .catch((err) => {
        console.log(err);
      })
  }

  //fermer model update
  function handleCloseModal() {
    ///  caissier(id)
    setShowModal(false);
  };

  //afficher model delete
  function showModalDelete() {
    setShowModalD(true)
  }
  //fermer model delete
  function handleCloseModalDelete() {
    setShowModalD(false)
  }
  //handle submit delete
  function handleSubmitDelete() { }
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    console.log(projet)
    axios.post('http://localhost:5001/api/menus/', { projet })
      .then(res => {
        console.log(res.status)

        if (res.status === 404) {
          console.log("404")
        }
        if (res.status === 200) {


          setData(res.data)

        }
      }).catch(err => {
        console.log(err)
      })


  }, [])
  function handleShowModal(id) {

 axios.post('http://localhost:5001/api/categories/',{projet})
      .then(res => {
          console.log(res.status)
     
          if (res.status === 404) {
              console.log("404")
          }
          else  { 
            console.log(res.data)
            const data = res.data;
            const categoryNames = data.map((category) => category.name);
            setCateg(categoryNames);
          }
        console.log(categ)}

      ).catch(err => { 
          console.log(err)
      })
      axios.post('http://localhost:5001/api/menus/getMenu',
      {id,projet})
      .then(res => {
        console.log(res.status)
        console.log(res.data)
        console.log(`http://localhost:3000/`)
     
          if (res.status === 404) {
              /alert('Password is wrong')/
              console.log("404")
          }
            else {
                setName(res.data.name)
                setEtat(res.data.etat)
                setDescription(res.data.description)
                setPrix(res.data.prix)
                setCategorie(res.data.categorie)
                setImage(res.data.image)
                setId(res.data._id)
               
              }
           // console.log("hu")
            // window.location.replace(`http://localhost:3000/pro/admins/ListCategorie`);

          
      }).then(() => { setShowModal(true) }
      ).catch(err => {
          console.log(err)
      })    


   }
  function handleSubmitAdd(e) {
    e.preventDefault();
    const formData = new FormData();
    formData.append("image", image);
    formData.append("projet", projet);
    formData.append("name", name);
    formData.append("description", description);
    formData.append("categorie", categorie);
    formData.append("etat", etat);
    formData.append("prix", prix);

    const menu = formData;

    axios
      .post("http://localhost:5001/api/addmenu", menu)
      .then((res) => {
        console.log(res.status);
        if (res.status === 404) {
          alert("Unable to upload image");
          console.log("404");
        } else {
          // alert("Image uploaded successfully");
          window.location.replace(
            `http://localhost:3000/pro/admins/ListMenu`
          );
        }
      })
      .catch((err) => {
        console.log(err);
      })
  }
  function handleSubmitDelete() { }
  function handleSubmit(e) {
    e.preventDefault()
        
    const menu={
        name,description,prix,image,etat,categorie,projet,id
            }
      console.log()
      axios.put(`http://localhost:5001/api/menus/update/`,
      menu)
          .then(res => {
              console.log(res.status)
              if (res.status === 404) {
                  console.log("404")
              }
              if (res.status === 200) {
                console.log("200")
                 window.location.replace(`http://localhost:3000/pro/admins/ListMenu/`);
    
              }
          }).catch(err => {
              console.log(err)
          })
  }
  return (

    <div className="App">
      <AdminNavbar />
      <section id="content">

        <nav>
          <i class='bx bx-menu' onClick={handleHide} ><AiOutlineMenu /> </i>
          <form action="#">
            <div class="form-input">
              <input type="search" placeholder="Search..." />
              <button type="submit" class="search-btn">
                <i class='bx bx-search' ><FaSearch style={{ fontSize: '15px' }} /></i>
              </button>
            </div>
          </form>

          <input type="checkbox" id="switch-mode" hidden />
          <label for="switch-mode" class="switch-mode"></label>

          <a href="#" class="profile">
            <img src={'http://localhost:5001/public/people.png'} />
          </a>
        </nav>

        <main>
          <div class="head-title">
            <div class="left">
              <h1>Menus</h1>

            </div>
            <a class="btn-download">
              <i class='bx bxs-cloud-download' ></i>
              <span class="text" onClick={handleShowModalAdd}><FaPlus /> &nbsp;&nbsp; Ajouter</span>
            </a>
          </div>



          <div class="table-data">
            <div class="order">
              <div class="head">
                <h3>Listes des Menus</h3>
                <i class='bx bx-search' ></i>
                <i class='bx bx-filter' ></i>
              </div>


              <table striped hover>
                <thead>
                  <tr>
                    <th> Image</th>
                    <th> Nom du plat</th>
                    <th>Description </th>
                    <th>Prix  </th>
                    <th>Catégorie</th>
                    <th>Etat </th>
                    <th>date_ajout</th>
                    <th>Actions</th>

                  </tr>
                </thead>
                <tbody>
                  {data.map(menu => (

                    <tr key={menu._id}>
                      <td><Image src={'http://localhost:5001' + menu.image} fluid />
                      </td>
                      <td> {menu.name}</td>
                      <td> {menu.description}</td>
                      <td> {menu.prix}</td>
                      <td> {menu.categorie}</td>
                      <td> {menu.etat}</td>
                      <td> {moment(menu.date_ajout).format('YYYY-MM-DD ')}</td>
                      <td><a> <FaEdit onClick={(e) => handleShowModal(menu._id)} /> </a>
                        <a> <FaTrash onClick={(e) => showModalDelete()} /></a>   </td>

                    </tr>))}
                </tbody>

              </table>
            </div>
          </div>
        </main>
      </section>
      <Modal show={showModalAdd} onHide={handleCloseModalAdd}>
        <Modal.Header closeButton>
          <Modal.Title>Ajouter un Menu</Modal.Title>
        </Modal.Header>
        <Modal.Body>

          <form action="" method="POST" autoComplete="off" className="sign-in-form" encType="multipart/form-data">
            <Form.Group controlId="formField1">
              <Form.Control type="text" name="name" minLength="4" className="input-field" required placeHolder="Nom "
                onChange={(e) => setName(e.target.value)} />
            </Form.Group>
            <Form.Group controlId="formField1">
              <Form.Control type="text" name="email" minLength="4" className="input-field" required placeHolder="description "
                onChange={(e) => setDescription(e.target.value)} />
            </Form.Group>
            <Form.Group controlId="formField1">
              <Form.Control type="Number" name="password" minLength="4" className="input-field" required placeHolder="Prix "
                onChange={(e) => setPrix(e.target.value)} />

            </Form.Group>
            <Form.Group controlId="formField1">

              <Form.Control type="file" name='image' className="form-control-file" id="image"
                onChange={handleFileInputChange}
              />
            </Form.Group>
            <Form.Group controlId="formField1">

              <Form.Select value={etat} onChange={handleChange}  >
                <option value={status.disponible}>{status.disponible}</option>
                <option value={status.non_disponible}>{status.non_disponible}</option>
              </Form.Select>
            </Form.Group>
            <Form.Group controlId="formField1">

              <Form.Select value={categorie} onChange={handleCategorie}  >
                {categ.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>

                ))}
              </Form.Select>

            </Form.Group>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModalAdd} >
            Annuler
          </Button>
          <Button variant="primary" onClick={handleSubmitAdd} >
            Ajouter
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>Modifier les informations du menu</Modal.Title>
        </Modal.Header>
        <Modal.Body>
      <form action="" method="POST" >
  
            <Form.Group controlId="formField1">
            <Form.Control type="text" name="name" minLength="4" className="input-field" required placeHolder="Nom "
              onChange={(e) => setName(e.target.value)}
              value={name} /> </Form.Group>
              <Form.Group controlId="formField1">
            <Form.Control type="text" name="email" minLength="4" className="input-field" required placeHolder="description " 
              onChange={(e) => setDescription(e.target.value)}
              value={description} /> </Form.Group>
              <Form.Group controlId="formField1">
            <Form.Control type="Number" name="password" minLength="4" className="input-field" required placeHolder="Prix " 
              onChange={(e) => setPrix(e.target.value)}
              value={prix} /> </Form.Group>
              <Form.Group controlId="formField1">
         
            <Form.Control type="file" name="date-embauche" minLength="4" className="input-field" required placeHolder=" image " 
              onChange={handleFileInputChange}
             /> </Form.Group>
              <Form.Group controlId="formField1">
        

            <Form.Select value={etat} onChange={handleChange} style={{ width: '300px' }} >
              <option value={status.disponible}>{status.disponible}</option>
              <option value={status.non_disponible}>{status.non_disponible}</option>
            </Form.Select>
            </Form.Group>
            <Form.Group controlId="formField1">
            <Form.Select value={categorie} onChange={handleCategorie} style={{ width: '300px' }} >
              {categ.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>

              ))}
            </Form.Select> 
            </Form.Group>
            </form>
            </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal} >
            Annuler
          </Button>
          <Button variant="primary" onClick={handleSubmit} >
            Modifier
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showModalD} onHide={handleCloseModalDelete}>
        <Modal.Header closeButton>
          <Modal.Title>voulez-vous continuer ?</Modal.Title>
        </Modal.Header>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModalDelete} >
            Annuler
          </Button>
          <Button variant="primary" onClick={handleSubmitDelete} >
            Supprimer
          </Button>
        </Modal.Footer>
      </Modal>

            </div>


  );
}
export default ListMenu;