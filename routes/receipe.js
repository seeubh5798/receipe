const express = require('express');

const router = express.Router();

const Receipe = require('./../models/receipe');

router.post('/', async(req,res, next)=>{

    try{
        console.log("before schema");
        const receipe = new Receipe(req.body);
        console.log("after schema");
        await receipe.save();
        console.log("after schema save");

        res.status(201).json(receipe);
    }
    catch(error){
        err.status = 400;
        next(err);
    }
})

router.get('/:id', async (req,res,next)=>{
    try{

        const receipe = await Receipe.findById(req.params.id);

        if(!receipe){
            return res.status(404).json({message : "Receipe not found"})
        }
        res.json(receipe);
    }
    catch(err){
        err.status = 400;
        next(err);
    }
})

router.patch('/:id', async(req, res, next)=>{
    try{
        const receipe = await Receipe.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if(!receipe){
            return res.status(404).json({message : "Receipe not found"})
        }
        res.json(receipe);
    }
    catch(err){
        err.status = 400;
        next(err);
    }
})

router.delete('/:id', async (req, res, next)=>{

    try{
        const receipe = await Receipe.findByIdAndDelete(req.params.id);

        if(!receipe){
            return res.status(404).json({message : "Receipe not found"})
        }
        res.json(receipe);
    }
    catch(err){
        err.status = 400;
        next(err);
    }
})

router.get('/', async(req, res, next)=>{

    try{
        const { page =1 , limit =10, name , ingredient , sortBy = 'createdAt' , order ='desc'} = req.query;

        const filter = {};

        if(name){
            filter.name = new RegExp(name, 'i');
           
        }
        if(ingredient){
            filter.ingredients = ingredient;
        }
        const sort = {};
        sort[sortBy] = order === 'asc' ? 1 : -1;

        const receipes = await Receipe.find(filter).sort(sort).skip((page-1)*limit).limit(Number(limit));

        const total = await Receipe.countDocuments(filter);

        res.json({
            page : Number(page),
            totalPages : Math.ceil(total/limit),
            total,
            receipes
        });
    }
    catch(err){
        err.status = 400;
        next(err);
    }
})

module.exports = router;