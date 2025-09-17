import mongoose from 'mongoose'
import 'dotenv/config'

const connectDB = () => {
const thing = mongoose.connect(process.env.DB_URI)
if(!thing){
    return console.log({"error" : "database does not connected"})
}
else{
    return console.log("databse connected")
}}
export default connectDB