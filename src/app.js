import express from 'express';
import productRoutes from "./Routes/product.routes.js";
import authRoutes from "./Routes/auth.routes.js";
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ─────────────────────────────────────────────────────
// SWAGGER CONFIG (se define primero para usarlo abajo)
// ─────────────────────────────────────────────────────
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Productos',
      version: '1.0.0',
      description: 'REST API con autenticación JWT para gestión de productos',
    },
    servers: [{ url: 'http://localhost:3000' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: [path.join(__dirname, './Routes/*.js')],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// ─────────────────────────────────────────────────────
// 1. HOME "/" — documentación de todas las rutas
// ─────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>API Productos — Documentación</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: system-ui, sans-serif; background: #f5f5f5; color: #1a1a1a; }

        header {
          background: #1a1a1a; color: #fff;
          padding: 2rem 2.5rem;
        }
        header h1 { font-size: 1.6rem; font-weight: 600; margin-bottom: .3rem; }
        header p  { font-size: .9rem; color: #aaa; }
        .swagger-btn {
          display: inline-block; margin-top: 1rem;
          background: #fff; color: #1a1a1a;
          text-decoration: none; font-size: .8rem; font-weight: 600;
          padding: .4rem 1rem; border-radius: 6px;
        }

        main { max-width: 760px; margin: 2rem auto; padding: 0 1.5rem 3rem; }

        .section-label {
          font-size: .7rem; font-weight: 700; letter-spacing: .08em;
          text-transform: uppercase; color: #888;
          margin: 2rem 0 .7rem;
        }

        .endpoint {
          background: #fff; border: 1px solid #e5e5e5;
          border-radius: 10px; padding: 1.1rem 1.3rem;
          margin-bottom: .6rem;
        }
        .endpoint-header { display: flex; align-items: center; gap: 10px; margin-bottom: .5rem; }

        .badge {
          font-size: .65rem; font-weight: 800; letter-spacing: .05em;
          padding: 3px 9px; border-radius: 4px; flex-shrink: 0;
        }
        .GET  { background: #dbeafe; color: #1e40af; }
        .POST { background: #dcfce7; color: #166534; }

        .path { font-family: 'Courier New', monospace; font-size: .9rem; font-weight: 600; }
        .tag-public { font-size: .68rem; padding: 2px 8px; border-radius: 20px;
                      background: #f0f0f0; color: #666; }
        .tag-auth   { font-size: .68rem; padding: 2px 8px; border-radius: 20px;
                      background: #fef9c3; color: #92400e; }

        .endpoint-desc { font-size: .875rem; color: #444; margin-bottom: .5rem; }

        .code-block {
          font-family: 'Courier New', monospace; font-size: .78rem;
          background: #f4f4f5; border-radius: 6px;
          padding: .5rem .9rem; color: #555; margin-top: .4rem;
          border-left: 3px solid #d1d5db;
        }
        .code-label { font-size: .7rem; font-weight: 600; color: #888; margin-top: .6rem; }

        .responses { margin-top: .6rem; display: flex; gap: 6px; flex-wrap: wrap; }
        .res-chip {
          font-size: .7rem; padding: 2px 8px; border-radius: 4px;
          background: #f4f4f5; color: #555; border: 1px solid #e0e0e0;
        }
        .res-chip.ok  { background: #dcfce7; color: #166534; border-color: #bbf7d0; }
        .res-chip.err { background: #fee2e2; color: #991b1b; border-color: #fecaca; }
      </style>
    </head>
    <body>

      <header>
        <h1>API Productos</h1>
        <p>REST API con autenticación JWT &mdash; Node.js + Express &mdash; v1.0.0</p>
        <a class="swagger-btn" href="/api-docs">Abrir Swagger UI &rarr;</a>
      </header>

      <main>

        <p class="section-label">Autenticación</p>

        <div class="endpoint">
          <div class="endpoint-header">
            <span class="badge POST">POST</span>
            <span class="path">/api/login</span>
          </div>
          <p class="endpoint-desc">
            Inicia sesión con credenciales y obtiene un token JWT.
            No requiere registro previo.
          </p>
          <p class="code-label">Request body</p>
          <div class="code-block">{ "name": "admin", "password": "123456" }</div>
          <p class="code-label">Respuesta exitosa</p>
          <div class="code-block">{ "name": "admin", "token": "eyJhbGci..." }</div>
          <div class="responses">
            <span class="res-chip ok">200 OK</span>
            <span class="res-chip err">401 Credenciales inválidas</span>
          </div>
        </div>

        <p class="section-label">Productos</p>

        <div class="endpoint">
          <div class="endpoint-header">
            <span class="badge GET">GET</span>
            <span class="path">/api/productos</span>
            <span class="tag-public">público</span>
          </div>
          <p class="endpoint-desc">Retorna la lista completa de todos los productos.</p>
          <div class="responses">
            <span class="res-chip ok">200 OK — array de productos</span>
            <span class="res-chip err">500 Error del servidor</span>
          </div>
        </div>

        <div class="endpoint">
          <div class="endpoint-header">
            <span class="badge GET">GET</span>
            <span class="path">/api/productos/:id</span>
            <span class="tag-public">público</span>
          </div>
          <p class="endpoint-desc">
            Retorna un producto específico por su ID numérico.
          </p>
          <p class="code-label">Parámetro de ruta</p>
          <div class="code-block">/api/productos/1</div>
          <div class="responses">
            <span class="res-chip ok">200 OK — producto encontrado</span>
            <span class="res-chip err">404 Producto no encontrado</span>
          </div>
        </div>

        <div class="endpoint">
          <div class="endpoint-header">
            <span class="badge POST">POST</span>
            <span class="path">/api/productos</span>
            <span class="tag-auth">requiere token JWT</span>
          </div>
          <p class="endpoint-desc">
            Crea un nuevo producto. Requiere autenticación en el header.
          </p>
          <p class="code-label">Request body</p>
          <div class="code-block">{ "nombre": "Teclado mecánico", "precio": 89.99 }</div>
          <p class="code-label">Header requerido</p>
          <div class="code-block">Authorization: Bearer &lt;token_del_login&gt;</div>
          <div class="responses">
            <span class="res-chip ok">201 Producto creado</span>
            <span class="res-chip err">401 Token requerido</span>
            <span class="res-chip err">403 Token inválido</span>
          </div>
        </div>

      </main>
    </body>
    </html>
  `);
});

// ─────────────────────────────────────────────────────
// 2. LOGIN OCULTO — solo accesible si sabes la URL
//    No aparece enlazado en ningún lado del proyecto
// ─────────────────────────────────────────────────────
app.get('/admin-access', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Acceso</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          font-family: system-ui, sans-serif;
          background: #f5f5f5;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .card {
          background: #fff;
          border: 1px solid #e5e5e5;
          border-radius: 14px;
          padding: 2.2rem 2.5rem;
          width: 100%;
          max-width: 400px;
        }
        h2 { font-size: 1.2rem; font-weight: 600; margin-bottom: .3rem; }
        .hint { font-size: .8rem; color: #888; margin-bottom: 1.8rem; }

        label {
          display: block;
          font-size: .78rem; font-weight: 600;
          color: #555; margin-bottom: .3rem; margin-top: 1rem;
        }
        input {
          width: 100%; padding: .55rem .85rem;
          border: 1px solid #d1d5db; border-radius: 7px;
          font-size: .9rem; outline: none;
          transition: border-color .2s;
        }
        input:focus { border-color: #1a1a1a; }

        /* El campo token es especial: solo lectura, resalta cuando llega */
        #token-field {
          background: #f9fafb;
          font-family: 'Courier New', monospace;
          font-size: .78rem;
          color: #166534;
          cursor: default;
        }
        #token-field.filled {
          background: #dcfce7;
          border-color: #86efac;
        }

        button {
          margin-top: 1.5rem; width: 100%;
          background: #1a1a1a; color: #fff;
          border: none; border-radius: 7px;
          padding: .65rem; font-size: .9rem; font-weight: 600;
          cursor: pointer; transition: background .2s;
        }
        button:hover { background: #333; }
        button:disabled { background: #999; cursor: not-allowed; }

        #msg {
          margin-top: 1rem; font-size: .82rem;
          text-align: center; min-height: 1.2rem;
        }
        .msg-error   { color: #991b1b; }
        .msg-success { color: #166534; }
      </style>
    </head>
    <body>
      <div class="card">
        <h2>Acceso al sistema</h2>
        <p class="hint">Panel de autenticación &mdash; solo accesible por URL directa</p>

        <label for="name-field">Name</label>
        <input id="name-field" type="text" placeholder="admin" autocomplete="off"/>

        <label for="pass-field">Password</label>
        <input id="pass-field" type="password" placeholder="••••••"/>

        <label for="token-field">Token</label>
        <input id="token-field" type="text" placeholder="El token aparecerá aquí..." readonly/>

        <button id="login-btn" onclick="doLogin()">Iniciar sesión</button>

        <p id="msg"></p>
      </div>

      <script>
        async function doLogin() {
          const name     = document.getElementById('name-field').value.trim();
          const password = document.getElementById('pass-field').value.trim();
          const btn      = document.getElementById('login-btn');
          const msg      = document.getElementById('msg');
          const tokenField = document.getElementById('token-field');

          if (!name || !password) {
            showMsg('Completa todos los campos.', 'error');
            return;
          }

          btn.disabled = true;
          btn.textContent = 'Verificando...';
          msg.textContent = '';

          try {
            const res = await fetch('/api/login', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name, password }),
            });

            const data = await res.json();

            if (res.ok) {
              tokenField.value = data.token;
              tokenField.classList.add('filled');
              showMsg('Login exitoso. Token generado correctamente.', 'success');
            } else {
              tokenField.value = '';
              tokenField.classList.remove('filled');
              showMsg(data.message || 'Credenciales inválidas.', 'error');
            }
          } catch (e) {
            showMsg('Error de conexión con el servidor.', 'error');
          } finally {
            btn.disabled = false;
            btn.textContent = 'Iniciar sesión';
          }
        }

        function showMsg(text, type) {
          const el = document.getElementById('msg');
          el.textContent = text;
          el.className = type === 'error' ? 'msg-error' : 'msg-success';
        }

        // Permite enviar con Enter
        document.addEventListener('keydown', e => {
          if (e.key === 'Enter') doLogin();
        });
      </script>
    </body>
    </html>
  `);
});

// ─────────────────────────────────────────────────────
// 3. RUTAS API
// ─────────────────────────────────────────────────────
app.use('/api/productos', productRoutes);
app.use('/api', authRoutes);

// ─────────────────────────────────────────────────────
// 4. SWAGGER UI
// ─────────────────────────────────────────────────────
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ─────────────────────────────────────────────────────
// 5. 404 — siempre al final
// ─────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    mensaje: `Ruta no encontrada: ${req.method} ${req.url}`,
  });
});

export default app;