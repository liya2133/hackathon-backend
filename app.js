const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())
app.use(express.json())
mongoose.connect("mongodb://liyasebastian2108_db_user:liya2133@ac-darivsu-shard-00-00.o79rfyx.mongodb.net:27017,ac-darivsu-shard-00-01.o79rfyx.mongodb.net:27017,ac-darivsu-shard-00-02.o79rfyx.mongodb.net:27017/hackathondb?ssl=true&replicaSet=atlas-zp9w17-shard-0&authSource=admin&appName=Cluster0").then(
() => {
console.log("mongo connected")
}
).catch(
    (error) => {
        console.log(error)
    }
)
const Hackathon=mongoose.model("Hackathon",new mongoose.Schema({

    Teamid: String,
    Teamname: String,
    Teamleadername: String,
    Leaderemail: String,
    Leaderphone: String,
    Collegename: String,
    Nomembers: String,
    Projecttitle: String,
    Problemstatement: String,
    Technologystack: String,
    Mentorname: String,
    Regdate: String,
    Tableno: String,

}))


app.get("/test", (request, response) => {

    response.send("hello")

})

app.get("/view-data", async(request, response) => {

    const Hackathon=await Hackathon.find()
    response.json(Hackathon)
})


app.post("/add-data", async (request, response) => {

    console.log(request.body)

    await Hackathon.create(request.body)
    response.json({"status":"Data added succesfully "})
})


app.listen(3000, (request,response) => {

    console.log("Server Started")
})