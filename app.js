// task 1: server creation

const express = require('express');
const app = express();
const path = require('path');
const ejsMate = require('ejs-mate');
const methodOverride = require('method-override')
const reviewRoutes = require('./routes/review')


app.engine('ejs',ejsMate);

app.listen(8080,()=>{
    console.log("Server connected successfully");
})

app.set("view engine","ejs");
app.set('views',path.join(__dirname,"views"));  // views folder

app.use(express.static(path.join(__dirname,"public")));//public folder
 // for creating form of products use middleware

  app.use(express.urlencoded({extended:true}))
  app.use(methodOverride('_method'))
  app.use(reviewRoutes); 

app.get('/',(req,res)=>{
    res.send("server working successfully");
    })


    //db connection

    const mongoose = require('mongoose');
    mongoose.connect('mongodb://127.0.0.1:27017/shopping-sam-app')
    .then(()=>{
        console.log("DB connected successfully");
    })
    .catch((err)=>{
        console.log("DB error");
        console.log(err);

    }
    )


    // seeding 
    const seedDB = require('./seed');
    // seedDB();


    //showing products initially

    const productRoutes = require('./routes/product');
    app.use(productRoutes );

   
  