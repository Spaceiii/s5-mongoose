import mongoose from 'mongoose';
import bodyParser from "body-parser";
import express from 'express';
import routes from "./src/routes/routes.js";

const PORT = process.env.PORT || 3000;
const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
routes(app);

mongoose.Promise = global.Promise;
mongoose.connect("mongodb://localhost:27017/mongotest", {})
  .then(() => {
    console.log("Successfully connected to the database");
  })
  .catch(err => {
    console.log('Could not connect to the database. Exiting now...', err);
    process.exit();
  });

app.get('/', (req, res) => {
  res.send('Hello World!');
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});