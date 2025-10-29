const express = require("express");
const categoryRoutes = require("./src/presentation/routes/categoryRoutes");

const app = express();
app.use(express.json());

app.use("/api/categories", categoryRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
