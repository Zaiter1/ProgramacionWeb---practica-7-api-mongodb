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
// PRÁCTICA 6: Completa los siguientes métodos de la API
// ============================================================

//POST /productos - Crear nuevo producto

//Miguel Zaiter Balbuena 2025-0928


app.post('/productos',(req,res)=>{   //middleware que nos premite interpretar los datos json

    //extrae los datos enviados del cliente 
    const {nombre,descripcion,precio}=req.body

    //Convierte el precio a numero 
    const precioNumerico = parseFloat(precio)
     
    //Aca hay validaciones de que los campos obligatorios esten completos y que el precio tenga numero valido
    if(!nombre||!descripcion|| !Number.isFinite(precioNumerico) || precioNumerico <= 0){
        return res.status(400).json({
            mensaje: 'Datos del producto invalido'
        })
    }

    //Crea un producto con id nuevo y map() obtiene los id y math se encarda de sumar 1 
    const nuevoProducto={
        id: Math.max(0,...productos.map(p =>p.id))+1,
        nombre,
        descripcion,
        precio: precioNumerico
    }
    //agrega el producto al arreglo 
    productos.push(nuevoProducto)
    
    //devuelve http y que los productos se crearon correctamente 
    res.status(201).json(nuevoProducto)
})


// PUT /productos/:id - Actualizar producto
app.put('/productos/:id', (req, res) => {

    //obtiene el ID del producto que se desea actualizar
    const id = parseInt(req.params.id)

    //aca se busca la posicion del producto dentro del arreglo, y findindex devuelve -1 si no hay elemento 
    const indice = productos.findIndex(p => p.id === id)

    //si el producto no existe,devuelve http 404
    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        })
    }

    //obtiene los nuevos datos enviados por el cliente 
    const {nombre, descripcion, precio} = req.body

    //convierte  el precio recibido a numero 
    const precioNumerico = parseFloat(precio)

    //validacion de datos y que el precio sea valido 
    if (!nombre || !descripcion || !Number.isFinite(precioNumerico) || precioNumerico <= 0) {
        return res.status(400).json({
            mensaje: 'Datos del producto invalidos'
        })
    }

    //aca se remplaza los datos del producto en la posicion encontrada, conservado el id 
    productos[indice] = {
        id,
        nombre,
        descripcion,
        precio: precioNumerico
    }

    //devuelve http 200 con el producto actualizado
    res.status(200).json({
        mensaje: 'Producto actualizado correctamente',
        producto: productos[indice]
    })
})

// DELETE /productos/:id - Eliminar producto

app.delete('/productos/:id', (req, res) => {

    //obtiene el id del producto a eliminar
    const id = parseInt(req.params.id)

    //busca la posicion del producto dentro del arreglo
    const indice = productos.findIndex(p => p.id === id)

    //si no existe devuelve error
    if (indice === -1) {
        return res.status(404).json({
            mensaje: 'Producto no encontrado'
        })
    }

    //elimina un producto desde la posicion y el splice() devuelve el arreglo con los elementos eliminados
    const eliminados = productos.splice(indice, 1)

    //devuelve http 200 y los datos del producto eliminado y el eliminados [0] obtiene el primero elemento del arreglo
    res.status(200).json({
        mensaje: 'Producto eliminado correctamente',
        producto: eliminados[0]
    })
})

const PORT= process.env.PORT || 3000

async function iniciarServidor()
{
    await conectarMongoDb()

    app.listen(PORT,()=>{
        console.log(`Servidor ejectandose en http://localhost:${PORT}`)
    })

}

iniciarServidor()
