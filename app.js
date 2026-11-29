//Miguel Zaiter 2025-0928

require('dotenv').config()

const express = require('express')
const mongoose=require('mongoose')
const Producto = require('./models/Producto')

const app = express()

app.use(express.json())

//Conexion a MongoDB
async function conectarMongoDb()
{
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Conexión exitosa a MongoDB')
    
    }catch(error){
        console.error('Error al conectar con MongoDB', error.message)
        process.exit(1)
    }
}

const productos = [
    {
        id: 1,
        nombre: 'Teclado inalambrico',
        descripcion: 'Teclado 101 teclas idioma ingles',
        precio: 1500.00
    },
    {
        id: 2,
        nombre: 'Mouse inalambrico',
        descripcion: 'Mouse optico inalambrico.',
        precio: 600.00
    },
    {
        id: 3,
        nombre: 'Monitor 23.5 pulgadas full hd',
        descripcion: 'Monitor Full HD panel IPS',
        precio: 6500.00
    }
]

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.status(200).json(productos)
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los productos'
        })
    }
})


// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    try {
        const id = req.params.id

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                mensaje: 'ID invalido'
            })
        }

        const producto = await Producto.findById(id)

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            })
        }

        res.status(200).json(producto)

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener el producto'
        })
    }
})


// ============================================================
// PRÁCTICA 7: Completa los siguientes métodos de la API
// ============================================================


//Miguel Zaiter Balbuena 2025-0928


// POST - Crear nuevo producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        if (!nombre || !descripcion || precio == null) {
            return res.status(400).json({
                mensaje: 'Datos del producto invalidos'
            })
        }

        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio
        })

        res.status(201).json(nuevoProducto)

    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                mensaje: 'Datos del producto invalidos'
            })
        }

        res.status(500).json({
            mensaje: 'Error al crear el producto'
        })
    }
})


// PUT - Actualizar producto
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
