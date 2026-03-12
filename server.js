
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://lequydon943_db_user:gau86Px9VEV5dVVB@cluster0.vlzntwk.mongodb.net/userroleapi")
    .then(() => console.log("MongoDB Atlas connected"))
    .catch(err => console.log(err));

const routes = require("./routes");
app.use("/", routes);

app.listen(3000, ()=>{
    console.log("Server running at http://localhost:3000");
});
