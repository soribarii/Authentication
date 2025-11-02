# Authentication API with Node.js, Express, Prisma & JWT

โปรเจกต์ฝึกทำระบบ Authentication ด้วย Node.js, Express, Prisma ORM, MySQL, bcrypt และ JWT

## 🛠️ เทคโนโลยีที่ใช้

- **Node.js** - JavaScript Runtime
- **Express.js** - Web Framework
- **Prisma** - ORM สำหรับจัดการฐานข้อมูล
- **MySQL** - ฐานข้อมูล
- **bcrypt** - สำหรับเข้ารหัสรหัสผ่าน
- **JWT (JSON Web Token)** - สำหรับการยืนยันตัวตน
- **MySQL Workbench** - เครื่องมือจัดการฐานข้อมูล
- **Postman** - เครื่องมือทดสอบ API

## 📋 ความสามารถของระบบ

- ✅ ลงทะเบียนผู้ใช้ใหม่ (Register)
- ✅ เข้าสู่ระบบ (Login)
- ✅ เข้ารหัสรหัสผ่านด้วย bcrypt
- ✅ สร้าง JWT Token สำหรับการยืนยันตัวตน

## 📁 โครงสร้างโปรเจกต์

```
project/
├── config/
│   └── prisma.js
├── controllers/
│   └── auth.controller.js
├── prisma/
│   └── schema.prisma
├── routes/
│   └── auth.route.js
├── utils/
│   ├── createError.js
│   └── validater.js
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## 🚀 การติดตั้งและรันโปรเจกต์

### 1. Clone โปรเจกต์

```bash
git clone https://github.com/soribarii/Authentication.git
cd Authentication
```

### 2. ติดตั้ง Dependencies

```bash
npm install
```

### 3. ตั้งค่า Environment Variables

สร้างไฟล์ `.env` ในโฟลเดอร์หลัก และเพิ่มข้อมูลต่อไปนี้:

```env
DATABASE_URL="mysql://username:password@localhost:3306/database_name"
SECRET_KEY="your_secret_key_here"
PORT=8000
```

### 4. ตั้งค่า Prisma และฐานข้อมูล

```bash
# สร้าง migration
npx prisma migrate dev --name init

# สร้าง Prisma Client
npx prisma generate
```

### 5. รันโปรเจกต์

```bash
npm start
```

หรือใช้ nodemon สำหรับ development:

```bash
npm run dev
```

## 📡 API Endpoints

### Authentication

#### 1. ลงทะเบียนผู้ใช้ใหม่

```
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "name": "Your Name",
  "password": "your_password"
}
```

**Response:**
```json
{
    "message": "Register Successfully"
}
```

#### 2. เข้าสู่ระบบ

```
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "your_password"
}
```

**Response:**
```json
{
    "message": "Login Successfully!",
    "payload": {
        "id": 1,
        "name": "Your Name",
        "role": "USER"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 🧪 การทดสอบด้วย Postman

1. Import Collection หรือสร้าง Request ใหม่
2. ตั้งค่า Base URL: `http://localhost:8000`

## 🔐 ความปลอดภัย

- ✅ รหัสผ่านถูกเข้ารหัสด้วย bcrypt ก่อนบันทึกลงฐานข้อมูล
- ✅ ใช้ JWT สำหรับการยืนยันตัวตน
- ✅ ไฟล์ `.env` ถูกเพิ่มใน `.gitignore` เพื่อไม่ให้ข้อมูลสำคัญถูกอัพโหลด

## 📝 หมายเหตุ

- โปรเจกต์นี้เป็นการฝึกทำเพื่อการเรียนรู้
- ไม่แนะนำให้นำไปใช้ใน Production โดยตรงโดยไม่มีการปรับปรุงความปลอดภัยเพิ่มเติม

## 📚 สิ่งที่ได้เรียนรู้

- การใช้ Prisma ORM เชื่อมต่อกับ MySQL
- การเข้ารหัสรหัสผ่านด้วย bcrypt
- การสร้างและตรวจสอบ JWT Token
- การสร้าง RESTful API ด้วย Express.js
- การใช้ Middleware สำหรับการตรวจสอบความถูกต้อง

## 👤 ผู้พัฒนา

**Your Name**
- GitHub: [@soribarii](https://github.com/soribarii)

## 📝 หมายเหตุ

- โปรเจกต์นี้เป็นการฝึกทำเพื่อการเรียนรู้
- ทำตามช่อง YouTube: [รอยไถ พัฒนา] - [สอน ExpressJS Authentication: JWT, Bcrypt, Prisma & Postman ครบจบในคลิปเดียว! | เขียนไม่ได้ให้เตะ](https://www.youtube.com/watch?v=PXPsfHCC2Ho)

## 📄 License

โปรเจกต์นี้เปิดให้ใช้งานได้อย่างอิสระ (Open Source)