// const express = require("express");
// const app = express();
// var cookieParser = require("cookie-parser");

// app.use(cookieParser());

// app.post("/cookies", (req, res) => {
//   res.cookie("nome", "Fran").send("cookies definidos");
// });

// app.get("/cookies", (req, res) => {
//   console.log("Cookies: ", req.cookies);
//   res.send("pegando os cookies");
// });

// app.listen(3000, () => {
//   console.log("Servidor iniciado em http://localhost:3000");
// });

const express = require("express");
const app = express();

app.use(express.json());

app.post("/json", (req, res) => {
  console.log(req.body);
  res.send("json");
});

app.listen(3000, () => {
  console.log("Servidor iniciado em http://localhost:3000");
});
