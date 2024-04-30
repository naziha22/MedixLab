const express = require("express");
const cors = require("cors");
const db_connect = require("./config/db_connect");
require("dotenv").config();
const app = express();



//connect to database
db_connect();
app.use(express.json());
//add cors
app.use(cors());

//our routes

app.use("/user", require("./routes/userRoute"));
app.use("/patients", require("./routes/patientRoute"));
app.use("/laboratoire", require("./routes/laboratoireRoute"));
app.use("/rendezvous", require("./routes/rendezvousRoute"));
app.use("/analyse", require("./routes/analyseRoute"));
app.use("/typeanalyse", require("./routes/typeanalyseRoute"));
app.use("/laboratoire", require("./routes/laboratoireRoute"));
app.use("/resultat", require("./routes/resultatRoute"));
app.use("/dossiermedicale", require("./routes/dossiermedicaleRoute"));

//get port from .env
PORT = process.env.PORT;

//test our server
app.listen(PORT, (err) =>
  err ? console.log(err) : console.log("server is running")
);
