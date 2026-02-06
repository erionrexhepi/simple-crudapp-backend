const mongoose = require("mongoose");

const MONGO_URI = "mongodb+srv://erion:BZtRy0DtW4B4tQXg@backenddb.zvzdd3r.mongodb.net/productdb?retryWrites=true&w=majority";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected ✅"))
  .catch((err) => console.error("Connection failed ❌", err));
