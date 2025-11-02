import dotenv from "dotenv"
import connectDB from "./db/index.js"
import { app } from "./app.js"

dotenv.config({
    path:'./.env'
})


connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000 , () => {
        console.log(`App is runing on PORT:${process.env.PORT}`);
    })
})
.catch((error) => {
    console.log("DB connection failed !!!",error);
})