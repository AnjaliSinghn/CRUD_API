const express = require('express');
const bodyParser = require('body-parser');
const empRoutes = require('./routes/empRoutes');
const sequelize = require('./config/db');

const app = express();
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send("Welcome");
});
app.use('/emps', empRoutes);

sequelize.sync({ alter: true })   
  .then(() => console.log("Database synced successfully"))
  .catch(err => console.error("Error syncing database:", err));

app.listen(5000, () => console.log("Server running on port 5000"));
