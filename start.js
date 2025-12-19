import express from "express"
import mongoose from 'mongoose';
import jwt from "jsonwebtoken"
import cookieParser from "cookie-parser"


const app = express();
app.use(cookieParser());


const db = await mongoose.connect('mongodb+srv://kamakhyaparihar14_db_user:0sGwcD@cluster0.5mjui5t.mongodb.net/')
  .then(() => console.log('Connected!'));


const User = new mongoose.Schema({
  username: String,
  password: String,
});

const MyModel = mongoose.model('user', User);



app.post("/register",(req,res)=>{
    const user= req.body;

  const username= user.username;
const password= user.password;
MyModel.user.push({ username: username,
    password:jwt.sign(password,10)
 });
 MyModel.bulkSave();
}
)


app.post("/login",(req,res)=>{
const password= mongoose.get(User.password)

const verifyPassword= jwt.verify(password,10)
const firewall = req.firewall;
if(password == verifyPassword){

     expressAccessToken, // attaching accessToken to request
  firewall,
  res.json({message: "login succesfully"},200);
}
else console.log("login fail");
  res.json({message: "login fail"},500)
}

)

app.post("/refresh-token",(req,res)=>{

    const accessToken = jwt.sign("weffwefewfef",1000);
const firewall = (req, res, next) => {
  const authorized = accessToken.includes(req.accessToken);
  if(!authorized) return res.status(403).send('Forbidden');
  next();

};

const refreshToken = jwt.sign("weffwefewfef",700000);
res.json({firewall})
}
)



