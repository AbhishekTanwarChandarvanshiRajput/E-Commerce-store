const  mongoose  = require("mongoose")

const mondbUrl = "mongodb+srv://abhishekrajput8804_db_user:jRtsTuO2Kd3KKTdQ@cluster0.tmrv7if.mongodb.net/comapoDB?retryWrites=true&w=majority&appName=Cluster0";

const connectDb=()=>{
    return mongoose.connect(mondbUrl);
}
module.exports={connectDb}