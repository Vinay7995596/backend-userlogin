const express = require("express");

const cors = require('cors')

const app = express();

const userRoutes = require("./routes/userRoutes");


app.use(cors())


// Middleware to read JSON request body
app.use(express.json());

// Register routes
app.use("/", userRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});