const express = require('express');
const router = express.Router();
const Product = require('../models/Product');


// showing products
router.get('/products',async(req,res)=>{
    let products = await Product.find({});
    res.render('products/index',{products});

})


// to show the form for new product
router.get('/products/new' , (req,res)=>{
    try{
        res.render('products/new');
    }
    catch(e){
        res.status(500).send(e.message);
    }
})

// to actually add the product
router.post('/products' ,   async(req,res)=>{
    try{
        let {name , img , price , desc} = req.body;
        await Product.create({name , img , price , desc });
       
        res.redirect('/products');
    }
    catch(e){
        res.status(500).send(e.message);
    }
})

// to show a particular product
router.get('/products/:id', async(req,res)=>{
    try{
        let {id} = req.params;
    
        let foundProduct = await Product.findById(id).populate('reviews');
        
        res.render('products/show' , {foundProduct})
    }
    catch(e){
      res.status(500).send(e.message);
    }
})

// form to edit the product
router.get('/products/:id/edit' , async(req,res)=>{
    try{
        let {id} = req.params;
        let foundProduct = await Product.findById(id);
        res.render('products/edit' , {foundProduct})
    }
    catch(e){
        res.status(500).render('error' , {err:e.message});
    }
})

// to actually edit the data in db
router.patch('/products/:id'  ,  async(req,res)=>{
    try{
        let {id} = req.params;
        let {name , img , price , desc} = req.body;
        await Product.findByIdAndUpdate( id , {name , img , price , desc}  )
       
        res.redirect(`/products/${id}`);
    }
    catch(e){
        res.status(500).render('error' , {err:e.message});
    }
})

// to delete a product
router.delete('/products/:id', async(req,res)=>{
    try{
        let {id} = req.params;
        const product = await Product.findById(id);

        // for(let id of product.reviews){
        //     await Review.findByIdAndDelete(id);
        // }

        await Product.findByIdAndDelete(id);
        
        res.redirect('/products');
    }
    catch(e){
        res.status(500).render('error' , {err : e.message});
    }
})







module.exports = router;