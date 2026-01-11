const express = require("express");
const path = require("path");

const app = express();

app.use("/static", express.static(path.resolve(__dirname, "frontend", "static")));

//video said is was "/*", which was not working, I ten checked the comments and there was one saying that it had to be "/{*any}" instead
app.get("/{*any}", (req, res) => {
   res.sendFile(path.resolve(__dirname, "frontend", "index.html")) ;
})

//basiclly saying: any path at all will go back to the root (index.html)
// no matter what path is sent to the web server, they will all go back to index.html

app.listen(process.env.PORT || 3000, () => console.log("Server running..."));