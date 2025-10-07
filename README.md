# 🚖 Taxi Executive Backend

Backend del sistema **Taxi Executive**, desarrollado con **Node.js**, **TypeScript**, **Express**, **MySQL**, **Redis** y **Prisma ORM**.  
Este servicio gestiona usuarios, conductores, tarifas y servicios de transporte en tiempo real.

---

## 📋 Pendientes

- [ ] Algoritmo para migración de BD vieja a nueva  
- [ ] Algoritmo de calculo de tarifa estimada
- [ ] Corrección en endpoints de facturación
- [ ] Corrección de bugs menores en la gestión de servicios

---

## ⚙️ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** ≥ 18 (para desarrollo)
- **Docker** y **Docker Compose** (para producción)
- **npm** ≥ 9
- Archivo `.env` configurado correctamente

---

## 🧪 Entorno de Desarrollo

.env
NODE_ENV=development
PORT=3000
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"tu-proyecto","private_key":"..."}
MYSQL_ROOT_PASSWORD=123456
MYSQL_USER=taxi
MYSQL_PASSWORD=taxi123
MYSQL_DATABASE=taxi_executive
DATABASE_URL=mysql://taxi:taxi123@localhost:3306/taxi_executive

Instala dependencias

npm install


Ejecuta las migraciones de Prisma


npx prisma migrate dev

Corre el proyecto en modo desarrollo

npm run dev


El servidor se ejecutará en:

👉 http://localhost:3000

-------------------------------------------------

🚀 Entorno de Producción (Docker)


.env
NODE_ENV=production
PORT=3000
FIREBASE_SERVICE_ACCOUNT_KEY={"type":"service_account","project_id":"tu-proyecto","private_key":"..."}
MYSQL_ROOT_PASSWORD=123456
MYSQL_USER=taxi
MYSQL_PASSWORD=taxi123
MYSQL_DATABASE=taxi_executive
DATABASE_URL=mysql://taxi:taxi123@mysql:3306/taxi_executive

Construye e inicia los contenedores

docker compose up --build -d

Esto levantará:

Backend: http://localhost:${PORT}

MySQL: puerto 3307

Redis: puerto 6380

Ver logs

docker compose logs -f app


🧹 Comandos útiles

Comando	Descripción
npm run dev	Corre el servidor en modo desarrollo
npm run build	Compila el proyecto a JavaScript
npm run start	Inicia el servidor en producción
npx prisma migrate dev	Ejecuta migraciones de Prisma en desarrollo
npx prisma migrate deploy	Ejecuta migraciones de Prisma en producción
docker compose up -d	Levanta los contenedores en segundo plano
docker compose down	Detiene los contenedores
docker compose logs -f	Muestra logs en tiempo real

🧩 Arquitectura

Node.js + Express → API principal

TypeScript → Tipado y mantenibilidad

Prisma ORM → Abstracción de base de datos y migraciones

MySQL → Base de datos relacional

Redis → Cache, colas y optimización de sesiones

Firebase → Autenticación y notificaciones push