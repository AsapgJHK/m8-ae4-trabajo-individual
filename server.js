const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 3000;


const JWT_SECRET = 'mi_clave_secreta_super_segura_123'; 


const users = [];
let userIdCounter = 1;


app.use(bodyParser.json());




const authenticateJWT = (req, res, next) => {
    
    const authHeader = req.headers.authorization;

    if (authHeader) {
       
        const token = authHeader.split(' ')[1]; 
        
        jwt.verify(token, JWT_SECRET, (err, user) => {
            if (err) {
                o
                console.error("Error de verificación de token:", err.message);
                return res.status(403).json({ 
                    message: "Token no válido o expirado.", 
                    error: err.message 
                });
            }

            
            req.user = user;
            next(); 
        });
    } else {
        
        res.status(401).json({ message: "Acceso denegado. Se requiere un token de autenticación." });
    }
};


app.post('/register', (req, res) => {
    const { email, password } = req.body;

    
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'El usuario ya existe.' });
    }

    
    const newUser = { 
        id: userIdCounter++, 
        email, 
        password 
    };
    users.push(newUser);

    console.log(`Usuario registrado: ${email}`);
    res.status(201).json({ 
        message: 'Usuario registrado con éxito.', 
        user: { id: newUser.id, email: newUser.email } 
    });
});



app.post('/login', (req, res) => {
    const { email, password } = req.body;

    
    const user = users.find(u => u.email === email);

    if (!user) {
        return res.status(401).json({ message: 'Credenciales inválidas: Usuario no encontrado.' });
    }

    
    if (user.password !== password) {
        return res.status(401).json({ message: 'Credenciales inválidas: Contraseña incorrecta.' });
    }

    
    const payload = { 
        userId: user.id, 
        email: user.email 
    };

    
    const options = { 
        expiresIn: '1h' 
    };

    const token = jwt.sign(payload, JWT_SECRET, options);

    
    console.log(`Usuario logueado: ${email}. Token generado.`);
    res.json({ 
        message: 'Inicio de sesión exitoso.', 
        token: token 
    });
});



app.get('/profile', authenticateJWT, (req, res) => {
    
    res.json({
        message: 'Acceso a ruta protegida exitoso.',
        data: `Bienvenido, usuario ID: ${req.user.userId} (${req.user.email}).`,
        tokenData: req.user 
    });
});



app.listen(PORT, () => {
    console.log(`🚀 Servidor Express ejecutándose en http://localhost:${PORT}`);
    console.log(`Usuarios de prueba:`, users); 
});