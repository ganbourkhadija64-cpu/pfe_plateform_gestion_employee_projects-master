import express from 'express'
import mysql from 'mysql'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import multer from 'multer'
import path from 'path'
import bodyParser from 'body-parser'
import nodemailer from 'nodemailer'
import dotenv from 'dotenv'
dotenv.config();

const app = express();


app.use(cookieParser());
app.use(express.json());
app.use(express.static('public'));
app.use(bodyParser.json());
app.use(cors(
  
));
const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "SEPmanagement"
})


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public')
    },
    filename: (req, file, cb) => {
        const filename= `${file.originalname}`;
        cb(null, filename);
    }
})

const upload = multer({
    storage: storage
})

con.connect(function (err) {
    if (err) {
        console.log("Error in Connection");
    } else {
        console.log("Connected");
    }
})

app.get('/getEmployee', (req, res) => {
    const sql = "SELECT * FROM employee";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Get employee error in sql" });
        return res.json({ Status: "Success", Result: result })
    })
})

app.get('/getStagiaire', (req, res) => {
    const sql = "SELECT * FROM stagiaires";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Get stagiaire error in sql" });
        return res.json({ Status: "Success", Result: result })
    })
})

app.get('/getAdmin', (req, res) => {
    const sql = "SELECT * FROM admins";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Get admin error in sql" });
        return res.json({ Status: "Success", Result: result })
    })
})

app.get('/getProjet', (req, res) => {
    const sql = "SELECT * FROM projets";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Get projet error in sql" });
        return res.json({ Status: "Success", Result: result })
    })
})

app.get('/getTache', (req, res) => {
    const sql = "SELECT * FROM taches";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Get projet error in sql" });
        return res.json({ Status: "Success", Result: result })
    })
})

app.get('/getAnnounce', (req, res) => {
    const sql = "SELECT * FROM announce";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Get announce error in sql" });
        return res.json({ Status: "Success", Result: result })
    })
})

app.get('/getMessage', (req, res) => {
    const sql = "SELECT * FROM contact";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Get message error in sql" });
        return res.json({ Status: "Success", Result: result })
    })
})

app.get('/getConge', (req, res) => {
    const sql = "SELECT * FROM demande";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Get demande error in sql" });
        return res.json({ Status: "Success", Result: result })
    })
})
app.get('/getA/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM admins where id = ?";
    con.query(sql, [id], (err, result) => {
        if (err) return res.json({ Error: "Get admins error in sql" });
        return res.json({ Status: "Success", Result: result })
    })
})


app.get('/detailemployees/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM employee WHERE id = ?';
  
    con.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching employee details' });
      } else if (results.length === 0) {
        res.status(404).json({ message: 'Employee not found' });
      } else {
        res.status(200).json({ Result: results[0] });
      }
    });
  });


  app.get('/projetdetail/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM projets WHERE id = ?';
  
    con.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching projet details' });
      } else if (results.length === 0) {
        res.status(404).json({ message: 'projet not found' });
      } else {
        res.status(200).json({ Result: results[0] });
      }
    });
  });

  app.put('/updateP/:id', (req, res) => {
    const id = req.params.id;
    const sql = "UPDATE projets set  ? WHERE id = ?";
    con.query(sql, [req.body, id], (err, result) => {
        if(err) return res.json({Error: "update projet error in sql"});
        return res.json({Status: "Success"})
    })
})
    

  app.get('/employeeprojet/:id', (req, res) => {
    const { id } = req.params;
    const query = ' SELECT e.* FROM employee AS e JOIN projets AS p ON e.id_project = p.id WHERE p.id = ?';
  
    con.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching projet details' });
      } else if (results.length === 0) {
        res.status(404).json({ message: 'projet not found' });
      } else {
        res.status(200).json({ Status: "Success", Result: results })
      }
    });
  })

  app.get('/employeetache/:id', (req, res) => {
    const { id } = req.params;
    const query = ' SELECT t.* FROM tache AS t JOIN projets AS p ON t.id_project = p.id WHERE p.id = ?';
  
    con.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching projet details' });
      } else if (results.length === 0) {
        res.status(404).json({ message: 'projet not found' });
      } else {
        res.status(200).json({ Status: "Success", Result: results })
      }
    });
  });
  
  app.put('/updateTaskStatus/:taskId', (req, res) => {
    const { taskId } = req.params;
    const { completed } = req.body;
  
    const query = 'UPDATE tache SET etat = ? WHERE id = ?';
  
    con.query(query, [completed ? 'terminé' : 'en cours', taskId], (error, results) => {
      if (error) {
        console.error('Error updating task status:', error);
        return res.status(500).json({ error: 'Failed to update task status' });
      }
      
      if (results.affectedRows === 0) {
        return res.status(404).json({ error: 'Task not found' });
      }
  
      res.json({ success: true });
    });
  });
  
  app.delete('/deletetache/:taskId', (req, res) => {
    const taskId = req.params.taskId;
  
    // Perform the task deletion logic
    const sql = 'DELETE FROM tache WHERE id = ?';
    con.query(sql, [taskId], (err, result) => {
      if (err) {
        console.error('Error deleting task: ', err);
        res.status(500).json({ message: 'Failed to delete task.' });
        return;
      }
      console.log('Task deleted successfully');
      res.status(200).json({ message: 'Task deleted successfully.' });
    });
  });


  app.get('/conge_detail/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM demande WHERE id = ?';
  
    con.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching demande details' });
      } else if (results.length === 0) {
        res.status(404).json({ message: 'Employee not found' });
      } else {
        res.status(200).json({ Result: results[0] });
      }
    });
  });



  app.get('/messagedetail/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM contact WHERE id = ?';
  
    con.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching demande details' });
      } else if (results.length === 0) {
        res.status(404).json({ message: 'Employee not found' });
      } else {
        res.status(200).json({ Result: results[0] });
      }
    });
  });
  
  app.get('/annonuncedetail/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM announce WHERE id = ?';
  
    con.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching employee details' });
      } else if (results.length === 0) {
        res.status(404).json({ message: 'Employee not found' });
      } else {
        res.status(200).json({ Result: results[0] });
      }
    });
  });


  app.get('/tachedetail/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM tache WHERE id = ?';
  
    con.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching tache details' });
      } else if (results.length === 0) {
        res.status(404).json({ message: 'tache not found' });
      } else {
        res.status(200).json({ Result: results[0] });
      }
    });
  });



  
  app.get('/projetdetail/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM projets WHERE id = ?';
  
    con.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching projet details' });
      } else if (results.length === 0) {
        res.status(404).json({ message: 'projet not found' });
      } else {
        res.status(200).json({ Result: results[0] });
      }
    });
  });


  app.get('/detailadmins/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM admins WHERE id = ?';
  
    con.query(query, [id], (err, results) => {
      if (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching admin details' });
      } else if (results.length === 0) {
        res.status(404).json({ message: 'admin not found' });
      } else {
        res.status(200).json({ Result: results[0] });
      }
    });
  });


app.put('/update/:id', (req, res) => {
    const id = req.params.id;
    const sql = "UPDATE employee set  ? WHERE id = ?";
    con.query(sql, [req.body, id], (err, result) => {
        if(err) return res.json({Error: "update employee error in sql"});
        return res.json({Status: "Success"})
    })
})
app.delete('/delete/:id', (req, res) => {
    const id = req.params.id;
    const email=req.params.email;
    const sql = `Delete FROM employee WHERE id =${id}`;
   
    con.query(sql, [id], (err, result) => {
        if (err) return res.json({ Error: "delete employee error in sql" });
        res.send('')
    })
   
})



app.delete('/deleteP/:id', (req, res) => {
    const id = req.params.id
    const sql = `Delete FROM projets WHERE id =${id}`;
    con.query(sql, [id], (err, result) => {
        if (err) return res.json({ Error: "delete projet error in sql" });
        return res.json({ Status: "Success" })
    })
})

app.put('/updateA/:id', (req, res) => {
    const id = req.params.id;
    const sql = "UPDATE admins set  ? WHERE id = ?";
    con.query(sql, [req.body, id], (err, result) => {
        if(err) return res.json({Error: "update employee error in sql"});
        return res.json({Status: "Success"})
    })
})
    
app.delete('/deleteA/:id', (req, res) => {
    const id = req.params.id;
    const sql = `Delete FROM admins WHERE id =${id}`;
    con.query(sql, [id], (err, result) => {
        if (err) return res.json({ Error: "delete admin error in sql" });
        return res.json({ Status: "Success" })
    })
   
})



const verifyUser = (req, res, next) => {
    const token = req.cookies.token;
    if(!token) {
        return res.json({Error: "Vous êtes pas connecté"});
    } else {
        jwt.verify(token, "jwt-secret-key", (err, decoded) => {
            if(err) return res.json({Error: "erreur d'authentification"});
            req.name = decoded.name;
            req.email=decoded.email;
            req.tel=decoded.tel;
            req.role=decoded.role;
            req.specialite=decoded.specialite;
            req.date=decoded.date;
            next();
        } )
    }
}
app.get('/',verifyUser, (req, res) => {
  return res.json({Status: "Success", name: req.name , email:req.email , tel : req.tel , role :  req.role, specialite:req.specialite,date:req.date})
})

app.post('/login', (req, res) => {
    const sql = "SELECT * FROM admins Where email = ? AND  password = ?";
    con.query(sql, [req.body.email, req.body.password], (err, result) => {
        if (err) return res.json({ Status: "Error", Error: "Error in runnig query" });
        if (result.length > 0) {
            const name = result[0].name;
            const email = result[0].email;
            const tel = result[0].tel;
            const role = result[0].role;
            const specialite = result[0].specialite;
            const date = result[0].date;
            const token = jwt.sign({name , email,tel,role,specialite,date}, "jwt-secret-key", { expiresIn: '1d' });
            res.cookie('token', token);
            return res.json({ Status: "Success" })
        } 
        else {
            return res.json({ Status: "Error", Error: "Wrong Email or Password" });
        }
    })
})


app.post('/employeelogin', (req, res) => {
  const sql = "SELECT * FROM employee Where email = ? AND  password = ?";
  con.query(sql, [req.body.email, req.body.password], (err, result) => {
    if (err) return res.json({ Status: "Error", Error: "Error in runnig query" });
    if (result.length > 0) {
        const name = result[0].name;
        const email = result[0].email;
        const tel = result[0].tel;
        const role = result[0].role;
        const specialite = result[0].specialite;
        const date = result[0].date;
        const token = jwt.sign({name , email,tel,role,specialite,date}, "jwt-secret-key", { expiresIn: '1d' });
        res.cookie('token', token);
        return res.json({ Status: "Success" })
    } 
    else {
        return res.json({ Status: "Error", Error: "Wrong Email or Password" });
    }
})
})

app.get('/getS/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM stagiaires where id = ?";
    con.query(sql, [id], (err, result) => {
        if (err) return res.json({ Error: "Get stagiaire error in sql" });
        return res.json({ Status: "Success", Result: result })
    })
})



app.put('/updateS/:id', (req, res) => {
    const id = req.params.id;
    const sql = "UPDATE stagiaires SET name=?,tel=?, email=?,password=?,description=?,role=?, specialite=?,type_stage=?,duree_stage=?,dateD=?,dateF=?,niveau=?,encadrant=? WHERE id = ?";
    const sql1 = "UPDATE users SET name=?,email=?,password=? WHERE email=?";
    
    con.query(sql, [req.body.name,req.body.tel, req.body.email,req.body.password, req.body.description, req.body.role,req.body.specialite,req.body.type_stage,req.body.duree_stage,req.body.dateD,req.body.dateF,req.body.niveau,req.body.encadrant,id], (err, results, fields) => {
        if (err) return res.json({ Error: "update stagiaire error in sql" });
        return res.json({ Status: "Success" })
    })
    con.query(sql1, [req.body.name, req.body.email,req.body.password,id], (err, results, fields) => {
        if (err) return res.json({ Error: "update stagiaire error in sql" });
        
    })
})

app.delete('/deleteS/:id', (req, res) => {
    const id = req.params.id;
    const email=req.params.email;
    const sql = `Delete FROM stagiaires WHERE id =${id}`;
    const sql1 = `Delete FROM users WHERE id =${email}`;
    con.query(sql, [id], (err, result) => {
        if (err) return res.json({ Error: "delete stagiaire error in sql" });
        return res.json({ Status: "Success" })
    })
    con.query(sql1, [id], (err, result) => {
        if (err) return res.json({ Error: "delete user error in sql" });
       
    })
})




app.get('/adminCount', (req, res) => {
    const sql = "Select count(id) as admin from admins";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Error in runnig query" });
        return res.json(result);
    })
})
app.get('/employeeCount', (req, res) => {
    const sql = "Select count(id) as employee from employee where role='employee'";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Error in runnig query" });
        return res.json(result);
    })
})
app.get('/stagiaireCount', (req, res) => {
    const sql = "Select count(id) as stagiaire from employee where role='stagiaire'";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Error in runnig query" });
        return res.json(result);
    })
})

app.get('/projetCount', (req, res) => {
    const sql = "Select count(id) as projet from projets";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Error in runnig query" });
        return res.json(result);
    })
})


app.get('/salary', (req, res) => {
    const sql = "Select sum(salary) as sumOfSalary from employee";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Error in runnig query" });
        return res.json(result);
    })
})

app.get('/count-by-month', (req, res) => {
    const sql = "SELECT MONTH(dateD) AS month, COUNT(*) AS count FROM projets GROUP BY MONTH(dateD)";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Error in runnig query" });
        return res.json(result);
    })
})

app.get('/categories', (req, res) => {
    const sql = "SELECT category, COUNT(*) * 100 / (SELECT COUNT(*) FROM projets) AS percentage FROM projets GROUP BY category";
    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Error in runnig query" });
        return res.json(result);
    })
})

app.get('/projectstatus', (req, res) => {
    const sql = "SELECT etat, COUNT(*) / (SELECT COUNT(*) FROM projets) * 100 AS percentage FROM projets GROUP BY etat";

    con.query(sql, (err, result) => {
        if (err) return res.json({ Error: "Error in runnig query" });
        return res.json(result);
    });
});


app.get('/getAn/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM announce where id = ?";
    con.query(sql, [id], (err, result) => {
        if(err) return res.json({Error: "Get announce error in sql"});
        return res.json({Status: "Success", Result: result})
    })
})

app.put('/updateAn/:id', (req, res) => {
  const id = req.params.id;
  const sql = "UPDATE announce set  ? WHERE id = ?";
  con.query(sql, [req.body, id], (err, result) => {
      if(err) return res.json({Error: "update announce error in sql"});
      return res.json({Status: "Success"})
  })
})

app.put('/updatetache/:id', (req, res) => {
  const id = req.params.id;
  const sql = "UPDATE tache set  ? WHERE id = ?";
  con.query(sql, [req.body, id], (err, result) => {
      if(err) return res.json({Error: "update tache error in sql"});
      return res.json({Status: "Success"})
  })
})
  

app.delete("/deleteAn/:id", (req, res) => {
    const id = req.params.id;
    const q = " DELETE FROM announce WHERE id = ? ";
  
    con.query(q, [id], (err, data) => {
      if (err) return res.send(err);
      return res.json(data);
    });
  });

  app.delete("/deleteM/:id", (req, res) => {
    const id = req.params.id;
    const q = " DELETE FROM contact WHERE id = ? ";
  
    con.query(q, [id], (err, data) => {
      if (err) return res.send(err);
      return res.json(data);
    });
  });

app.get('/logout', (req, res) => {
    res.clearCookie('token');
    return res.json({ Status: "Success" });
})

app.use('/public',express.static(path.resolve('public')));
app.post('/create', upload.single('image'), function (req, res, next) {
    const sql ="INSERT INTO employee (`name`, `email`,`tel`, `password`,`address`, `salary`, `date` ,`description`,`role`, `specialite`,`id_project`, `image` ) values (?)";
    console.log(req.body)
    console.log(req.file)
        const {originalname}=req.file;
        const image=`/public/${originalname}`
    const values = [
        req.body.name,
        req.body.email,
        req.body.tel,
       req.body.password,
        req.body.address,
        req.body.salary,
        req.body.date,      
        req.body.description,
        req.body.role,
        req.body.specialite,
        req.body.id_project,
        image
      ];

    con.query(sql, [values], function (err, result) {
  if (err) throw err;
  
  console.log("Data inserted successfully!");
  res.send("Data inserted successfully!");
});
    
})
app.post('/createAn', bodyParser.urlencoded({ extended: false }), function (req, res, next) {
   
    
    const titre = req.body.titre;
    const createur = req.body.createur;
    const description = req.body.description;
    const sql ="INSERT INTO announce (titre, createur,description) values (?,?,?)";
        con.query(sql, [titre, createur, description], function (err, result) {
  if (err) throw err;
  
  console.log("annonce publié!");

});
    
});

app.post('/createA',  bodyParser.urlencoded({ extended: false }),function (req, res , next) {
    const sql = "INSERT INTO admins (name, email, password,tel, salary,address, description, role, specialite, date) VALUES (?,?,?,?,?,?,?,?,?,?)";
      const values = [
        req.body.name,  
        req.body.email,
        req.body.password,
        req.body.tel,
        req.body.salary,
        req.body.address,
        req.body.description,
        req.body.role,
        req.body.specialite,
        req.body.date
      ];
  
      con.query(sql, values, (err, res) => {
        if (err) throw err;
      console.log("Data inserted successfully!");
       
      });
    });
  

  // Get a specific employee by ID
app.get('/employee/:id', (req, res) => {
    const { id } = req.params;
  
    // Execute a MySQL query to fetch employee data
    con.query('SELECT * FROM employee WHERE id = ?', [id], (error, results) => {
      if (error) {
        console.error('Error fetching employee:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
      }
  
      if (results.length === 0) {
        return res.status(404).json({ error: 'Employee not found' });
      }
  
      const employee = results[0];
      res.json(employee);
    });
  });

app.post('/createS', bodyParser.urlencoded({ extended: false }), function (req, res) {
    const name = req.body.name;
    const tel = req.body.tel;
    const email = req.body.email;
    const password = req.body.password;
    const description = req.body.description;
	const role = req.body.role;
    const specialite  = req.body.specialite;
    const type_stage= req.body.type_stage;
    const duree_stage= req.body.duree_stage;
    const dateD= req.body.dateD;
    const dateF= req.body.dateF;
    const niveau= req.body.niveau;
    const encadrant= req.body.encadrant;
	const image  = req.body.image;



    const sql = `INSERT INTO stagiaires (name,email,tel,password,description,role,specialite,type_stage,duree_stage,dateD,dateF,niveau,encadrant,image) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;
    const sql1=`INSERT INTO users (name , email , password , role) VALUES (?,?,?,'stagiaire')`
    con.query(sql, [name, email,tel, password,description,role, specialite,type_stage,duree_stage,dateD,dateF,niveau,encadrant, image], (err, result) => {
        if (err) throw err;
        console.log("Data inserted successfully!");
        res.send("Data inserted successfully!");
    });
    con.query(sql1,[name,email,password,role], (err, result,fields) => {
        if (err) throw err;
        console.log("Data inserted successfully!");
    });
});

app.post('/createProjet', (req, res) => {
    const sql = "INSERT INTO projets (nom_projet, category, etat, sujet_projet, dateD, dateF) VALUES (?, ?, ?, ?, ?, ?)";
    const values = [
      req.body.nom_projet,
      req.body.category,
      req.body.etat,
      req.body.sujet_projet,
      req.body.dateD,
      req.body.dateF
    ];
  
    con.query(sql, values, (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Error creating project' });
      }
  
      return res.json({ success: true });
      
    });
  });
  


  app.post('/createtache', (req, res) => {
    const sql = "INSERT INTO tache (name, description, etat, employee_name, id_project) VALUES ( ?, ?, ?, ?, ?)";
    const values = [
      req.body.name,
      req.body.description,
      req.body.etat,
      req.body.employee_name,
      req.body.id_project
    ];
  
    con.query(sql, values, (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Error creating project' });
      }
  
      return res.json({ success: true });
      
    });
  });
  



  app.post('/createCon', (req, res) => {
    const sql = "INSERT INTO demande (name, email, demande) VALUES (?, ?, ?)";
    const values = [
      req.body.name,
      req.body.email,
      req.body.demande
    ];
  
    con.query(sql, values, (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Error creating demande' });
      }
  
      return res.json({ success: true });
      alert('inserted successfully')
      console.log('inserted successfully')

    });
  });


  app.post('/createContact', (req, res) => {
    const sql = "INSERT INTO contact (name, email,sujet, message) VALUES (? ,?, ?, ?)";
    const values = [
      req.body.name,
      req.body.email,
      req.body.sujet,
      req.body.message
    ];
  
    con.query(sql, values, (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Error creating message' });
      }
  
      return res.json({ success: true });
      alert('inserted successfully')
      console.log('inserted successfully')


          // Query the database to retrieve the email addresses of the admins
    const adminEmailsQuery = 'SELECT email FROM admins';
    con.query(adminEmailsQuery, (err, adminEmails) => {
      if (err) {
        console.error('Error retrieving admin emails:', err);
        return res.status(500).json({ error: 'Error retrieving admin emails' });
      }

      // Send email to admins
      const adminEmailList = adminEmails.map((admin) => admin.email);
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: adminEmailList.join(','),
        subject: 'New Contact Form Submission',
        text: `You have received a new contact form submission from ${name} (${email}).\n\Sujet: ${sujet}\nMessage: ${message}`
      };

      // Use Nodemailer to send the email
      transporter.sendMail(mailOptions, (err) => {
        if (err) {
          console.error('Error sending email to admins:', err);
          return res.status(500).json({ error: 'Error sending email to admins' });
        }

        return res.json({ success: true });
        
      });
    });
    });
  });


// Route to update the "reponse" column
app.put('/updateConge/:congeId', (req, res) => {
    const { congeId } = req.params;
    const { reponse } = req.body;
  
    const query = 'UPDATE demande SET reponse = ? WHERE id = ?';
    con.query(query, [reponse, congeId], (err, results) => {
      if (err) {
        console.error('Error updating "reponse" column:', err);
        res.status(500).json({ error: 'Failed to update "reponse" column' });
      } else {
        res.status(200).json({ message: 'Reponse column updated successfully' });
       
      }
    });
  });

  // Route to update the "reponse" column
app.put('/updateCongerefuse/:congeId', (req, res) => {
    const { congeId } = req.params;
    const { reponse } = req.body;
  
    const query = 'UPDATE demande SET reponse = ? WHERE id = ?';
    con.query(query, [reponse, congeId], (err, results) => {
      if (err) {
        console.error('Error updating "reponse" column:', err);
        res.status(500).json({ error: 'Failed to update "reponse" column' });
      } else {
        res.status(200).json({ message: 'Reponse column updated successfully' });
      }
    });
  });
  
app.listen(8081, () => {
    console.log("Running");
})
