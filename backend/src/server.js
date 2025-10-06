const app = require(".");
const { connectDb } = require("./Config/db");

const PORT=5454;
app.listen(PORT, async()=>{
    await connectDb(); 
    console.log("e-commerce-api listening on: ",PORT);
})