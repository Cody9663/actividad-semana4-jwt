const express = require('express');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'clave_secreta';

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: true,
  credentials: true
}));

// Usuarios ficticios
const usuarios = [
  { username: 'admin', password: '1234' },
  { username: 'usuario', password: 'abcd' }
];

// Ruta base
app.get('/', (req, res) => {
  res.send('Servidor funcionando');
});

// Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = usuarios.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({
      message: 'Credenciales incorrectas. No autorizado.'
    });
  }

  const token = jwt.sign(
    { username: user.username },
    SECRET_KEY,
    { expiresIn: '1h' }
  );

  res.cookie('token', token, {
    httpOnly: true,
    secure: false
  });

  res.json({
    message: 'Login exitoso - rama login',
    token
  });
});

// Middleware
function verificarToken(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: 'Acceso denegado desde middleware'
    });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      message: 'Token inválido o expirado'
    });
  }
}

// Ruta privada
app.get('/privada', verificarToken, (req, res) => {
  res.json({
    message: `Bienvenido ${req.user.username}`
  });
});

// Logout
app.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({
    message: 'Sesión cerrada correctamente'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});