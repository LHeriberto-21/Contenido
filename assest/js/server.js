const mongoose = require('mongoose');
const express = require ('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());
app.use(cors());

// URL de Conexión (ajusta según tu configuración)
const mongoURL = 'mongodb://localhost:27017/local'; // O la URL de Atlas si es el caso

// Conectar a MongoDB
mongoose.connect(mongoURL)
    .then(() => console.log('Conectado a MongoDB'))
    .catch((err) => console.error('Error al conectar a MongoDB:', err));

    const userSchema = new mongoose.Schema({
        username: { type: String, unique: true },
        password: String,
        email: { type: String, unique: true },
    });

    const User = mongoose.model('User', userSchema);

// ruta para manejar el alta de un usuario
app.post('/register', async (req, res) => {
    try {
        const { username, password, email } = req.body;

        // Verificar si el usuario ya existe (por username o email)
        const existingUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existingUser) {
            return res.status(400).json({ message: 'El usuario o email ya está registrado' });
        }

        // Encriptar la contraseña
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Crear un nuevo usuario con los datos recibidos
        const newUser = new User({ username, password: hashedPassword, email});

        // Guardar el usuario en la base de datos
        await newUser.save();
        res.status(201).json({ message: 'Usuario registrado con éxito', newUser });
    } catch (error){
        res.status(500).json({ message: 'Error al registrar el usuario', error });
    }

});

const PORT = process.env.PORT || 3000; // Aquí se define el puerto
    app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));

// Ruta para crear un usuario
// app.post('/register', async (req, res) => {
//     try {
//         const { username, password, email } = req.body;

//         // Crear un nuevo usuario con los datos recibidos
//         const newUser = new User({ username, password, email });

//         // Guardar el usuario en la base de datos
//         await newUser.save();

//         res.status(201).json({ message: 'Usuario registrado con éxito', newUser });
//     } catch (error){
//         res.status(500).json({ message: 'Error al registrar el usuario', error });
//     }
// });

//         db.getCollection('User').find({});
//         res.status(201).json({ message: 'Usuario registrado con éxito', newUser });
//     } catch (error){
//         res.status(500).json({ message: 'Error al registrar el usuario', error });
//     }
// });

// const userSchema = new mongoose.Schema({
//     username: String,
//     password: String,
//     email:  String,
// });

// const User = mongoose.model('User', userSchema);

// const newUsuario = new User({
//     username: "Heriberto",
//     email: "hl4229705@gmail.com",
//     password: "Chocolate123"
// });

// newUsuario.save().then(()=> console.log("Usuario guardado")).catch(error => console.log("error", error));
