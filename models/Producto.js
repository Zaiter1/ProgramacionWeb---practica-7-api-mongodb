//Importa Mongoose para trabajar con mongoDB
const mongoose = require('mongoose')

//Aca se definen la estrucutra y las validaciones de los productos 
const productoSchema = new mongoose.Schema({

    nombre: {
        type:String,
        required: true
        //cadena de texto obligatoria
    },
    descripcion:{
        type:String,
        required:true
        //cadena de texto obligatoria

    },
    precio:{
        type:Number,
        required:true,
        min:0   //El precio no puede ser negativo 
    }

})

//Crea y exporta el modelo Producto para utilizarlo en app.js
module.exports=mongoose.model('Producto',productoSchema)