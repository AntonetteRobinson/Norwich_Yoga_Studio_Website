const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({extended: true }));

app.get('/', (req, res) => {
  //res.send('Hello, Welcome to my Node.js Express Application!');
  res.sendFile(index.html, err => {
    if (err) {
      console.log(err);
    }
    });
});

app.get("/hello/", (req, res) => {
    res.send("This is a test for the hello route");
});

app.get("/hello/:name/", (req, res) => {
    const name = req.params.name;

    res.send(`Hello, ${name}! Welcome to my Node.js Express Application!`);
});

app.post("/contact",(req,res)=>{

  

  let name = req.body.name;
  let email = req.body.email;
  let message = req.body.message;

  console.log(req.body);
  res.json({name:name, email:email});
  
});

// app.post("/contact", (req,res)=>{
// res.send("Response from server: Hello ${name},thank you for your message!We will contact you at ${email}. ")
// });



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});