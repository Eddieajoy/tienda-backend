
---

# 📁 `tienda_backend/README.md`

```md
# Tienda de Artículos – Backend (Node.js + Express + SQLite)

API REST desarrollada en **Node.js** con **Express** y **SQLite** para la gestión de productos y pedidos de una tienda.

---

## Funcionalidades
- Registro de productos con precio y stock
- Registro de pedidos con datos del cliente
- Consulta de pedidos por parte del vendedor

---

## Requisitos
- Node.js 18+ (recomendado)
- npm

---

## Instalación y ejecución (localhost)

1. Abrir una terminal en la carpeta `tienda_backend`
2. Instalar dependencias:
   ```bash
   npm install
copy .env.example .env
npm run dev
El servidor quedará disponible en:
http://localhost:3001
| Método | Ruta                 | Descripción                       |
| ------ | -------------------- | --------------------------------- |
| GET    | `/api/products`      | Lista de productos                |
| POST   | `/api/products`      | Crear producto                    |
| POST   | `/api/orders`        | Registrar pedido                  |
| GET    | `/api/seller/orders` | Ver pedidos con datos del cliente |
