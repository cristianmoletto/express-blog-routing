import express from "express";
import postRouter from "./Routers/posts.js"
import posts from "./postArray.js";

const app = express();
const port = 3000;

app.use(express.static("public"));

// rotta di base
app.get("/", (req, res) => {
  const response = {
    message: "Benvenuti nel Server del mio blog",
  };
  res.json(response);
});


app.use("/posts", postRouter);



app.listen(port, () => {
  console.log(`The server is listening on port ${port}`);
});
