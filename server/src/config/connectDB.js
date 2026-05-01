
import mongoose from "mongoose";

async function connectDB(){

    
     try {
      mongoose.connection.on('connected',()=>{
        console.log("Inventory Database Connected")
     } )

    await mongoose.connect(process.env.MONGODB_URI)
      
     } catch (error) {
       console.log(error)
     }
}



export default connectDB