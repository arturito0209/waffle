import mongoose from "mongoose"
import "dotenv /config "

 async function conectarBD(){
	try {
		const respuestaMongo=await mongoose.connect("process.env.SECRET_MONGO")
	//mongooose.connect("")
		console.log("conexion con mongoDB compas")
	}
	catch(err){
		console.log("error"+err)
	}
}
export default conectarBD