const express = require("express");
const path = require("path");

const app = express();

app.get("/{*any}", (req, res) => {
   res.sendFile(path.resolve("frontend", "index.html")) ;
})

//basiclly saying: any path at all will go back to the root (index.html)
// no matter what path is sent to the web server, they will all go back to index.html

app.listen(process.env.PORT || 3000, () => console.log("Server running..."));