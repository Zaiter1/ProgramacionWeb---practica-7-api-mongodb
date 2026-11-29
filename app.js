//Miguel Zaiter 2025-0928

//Practica 7

//carga las variables del entorno del archivo .env
require('dotenv').config()

//Importan las dependecias y el modelo del producto
const express = require('express')
const mongoose=require('mongoose')
const Producto = require('./models/Producto')

//crea instancia de express
const app = express()

//esto permite recibir datos en formato json
app.use(express.json())

//funcion para conexion a MongoDB
async function conectarMongoDb()
{
    try{
        //establece la conexion usando la URI(cadena para conectarnos a mongodb) del archivo 
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Conexión exitosa a MongoDB') //mensaje si la conexion es exitosa
    
    }catch(error){

        //erros que se muestra si no se establece la conexion
        console.error('Error al conectar con MongoDB', error.message)

        //detiene la aplicacion si falla la canexion
        process.exit(1)
    }
}

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {

        //obtiene todos los productos almacenados den Mongodb
        const productos = await Producto.find()

        //devueve http 200 con la lista de productos 
        res.status(200).json(productos)

    } catch (error) {

        //si ocurre un error inesperado devuelve http 500
        res.status(500).json({
            mensaje: 'Error al obtener los productos'
        })
    }
})


// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    try {

        //obtiene el id enviado mediante la url
        const id = req.params.id

        //verifica que tenga el id tenga un formato valido de mongodb
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                mensaje: 'ID invalido'
            })
        }

        //busca el producto en mongdb mediante su id
        const producto = await Producto.findById(id)

        //si el producto no existe devuelve http 404
        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        //devuelve http 200 con los datos del producto encontrado 
        res.status(200).json(producto)

    } catch (error) {

        //si ocurre algun error no esperado devuelve http 500
        res.status(500).json({
            mensaje: 'Error al obtener el producto'
        })
    }
})


// POST - Crear nuevo producto
app.post('/productos', async (req, res) => {

    try {

        //obtiene los datos enviados por el cliente 
        const { nombre, descripcion, precio } = req.body

        //aca se validan que los campos obligatorios esten completos 
        //si falta algun campo devuelve http 400

        if (!nombre || !descripcion || precio == null) {
            return res.status(400).json({
                mensaje: 'Datos del producto invalidos'
            })
        }

        //crea y al almacena el nuevo producto en Mongodb
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio
        })

        //devuelve http 201 con los datos del producto creado 
        res.status(201).json(nuevoProducto)

    } catch (error) {

        // capturar los errores de validacion definidos en el schema
        //ejemplo es un precio negativo
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                mensaje: 'Datos del producto invalidos'
            })
        }

        //devuelve http 500 si hay un error innesperado
        res.status(500).json({
            mensaje: 'Error al crear el producto'
        })
    }
})


// PUT /productos/:id - Actualizar producto
app.put('/productos/:id', async (req, res) => {

    try {
        //obtiene el id
        const id = req.params.id

        //Verifica que el ID tenga un formato valido de MongoDB
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                mensaje: 'ID invalido'
            })
        }

        //Obtiene los nuevos datos enviados por el cliente
        const { nombre, descripcion, precio } = req.body

        // Validar campos obligatorios
        if (!nombre || !descripcion || precio == null) {
            return res.status(400).json({
                mensaje: 'Datos del producto invalidos'
            })
        }

         // Busca el producto por su ID y actualiza sus datos en MongoDB
         //el new: true devuelve el producto actualizad
         // runValidatitrs : true aplica las validaciones del Schema 
        const producto = await Producto.findByIdAndUpdate(
            id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true }
        )

        //si el producto no existe devuelve http 404
        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        //sea ctualiza el producto 
        res.status(200).json({
            mensaje: 'Producto actualizado correctamente',
            producto
        })

    } catch (error) {

        //aca se capturan erroes de validacion o conversion de datos
        // un ejemplo es un preccio negativo
        if (error.name === 'ValidationError' ||
            error.name === 'CastError') {
            return res.status(400).json({
                mensaje: 'Datos del producto invalidos'
            })
        }
        
        //si hay algun error no esperado devuelve http 500
        res.status(500).json({
            mensaje: 'Error al actualizar el producto'
        })
    }
})

// DELETE /productos/:id - Eliminar producto

app.delete('/productos/:id', async (req, res) => {
    try {

        // Ootiene el ID del producto que se desea eliminar
        const id = req.params.id

        // verifica que el ID tenga un formato valido de mongoDB
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                mensaje: 'ID invalido'
            })
        }

        // Busca el producto por su ID y lo elimina de mongoDB
        const producto = await Producto.findByIdAndDelete(id)

        // si el producto no existe devuelve HTTP 404
        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        // devuelve HTTP 200 con el mensaje de confirmacion y los datos del producto eliminado
      
        res.status(200).json({
            mensaje: 'Producto eliminado correctamente',
            producto
        })

    } catch (error) {

        // si ocurre un error inesperado devuelve HTTP 500
        res.status(500).json({
            mensaje: 'Error al eliminar el producto'
        })
    }
})

//obtiene el puerto del archivo .env o utiliza 3000 por defecto
const PORT= process.env.PORT || 3000

//funcion para iniciar servidor
async function iniciarServidor()
{
    //espera la coneccion de mongoDB
    await conectarMongoDb()

    //aca se muestra en consola la direccion del servidor 
    app.listen(PORT,()=>{
        console.log(`Servidor ejectandose en http://localhost:${PORT}`)
    })

}

iniciarServidor()
