import express from "express";
const app = express();
const port = 8001;

////app.use(express.json()); // <-- Important for parsing JSON body
//app.[http method]
// GET route
//app.get("/", (req, res) => {
 // res.json({ name: "ayush", class: "12" });
//});

// POST route
//app.post("/", (req, res) => {
 // let body = req.body;
 // console.log(body);

 // res.send("hello");
//});
let users=[
  {
    "id": 1,
    "name": "Ayush",
    "class": "12",
    "marks": 89
  },
  {
    "id": 2,
    "name": "Sundaram",
    "class": "11",
    "marks": 94
  },
  {
    "id": 3,
    "name": "Priyanshu",
    "class": "10",
    "marks": 87
  },
  {
    "id": 4,
    "name": "Asad",
    "class": "12",
    "marks": 91
  },
  {
    "id": 5,
    "name": "Rahul",
    "class": "11",
    "marks": 85
  }
]
app.get("/user",(req,res)=>{
  res.json(users)
})
app.get("/user/:id", (req, res) => {
  let id = parseInt(req.params.id);
  let existingUser = users.find(user => user.id === id);
  res.json(existingUser || { error: "User not found" });
});
app.get("/search",(req,res)=>{
  let query=req.query

  res.json(query)
})


// Start server
app.listen(port, () => {
  console.log(`Server is started at ${port}`);
});
// node,js me server banane ka tarika 
/*import http from "http";
const port=9001
const server=http.createServer((req, res)=>{
if(req.url == "/"){
res.end("welcome to home route")
}
else if(req.url== "/about"){
res.end("welcome to about route")
}
else if(req.url== "/contact"){
res.end("welcome to contact route")
}
else{res.end("404 not found")
}
})
server.listen(port, ()=>{
console.log("server is started");
})
*/
