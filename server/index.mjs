import app from "./app.mjs";
import dbConnect from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";

const port = process.env.PORT || 8000;

console.log('Server running in', process.env.NODE_ENV || 'development', 'mode');

dbConnect();
connectCloudinary();

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
