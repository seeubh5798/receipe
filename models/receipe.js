const mongoose = require('mongoose');


const ReceipeSchema = new mongoose.Schema({
    name : {type : String , required : true},
    ingredients: [{ type : String, required : true}],
    instructions: [ {type : String , required :true}],
    prepTime : { type : Number , required : true},
    createdAt : { type: Date, default : Date.now}
})


module.exports = mongoose.model('Receipe' , ReceipeSchema);