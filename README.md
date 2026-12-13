# Framework practical exercises

Node.js and Express exercises from a web frameworks course.

## Tech stack

- Node.js
- Express
- MongoDB with Mongoose
- bcrypt

## What it does

- **TP1:** a first HTTP server and a REST API over an in-memory user list
- **TP2:** a user API with MongoDB, routes, controllers, a request-logging middleware and password hashing

## Getting started

```bash
cd "TP1 express"
npm install
node serveur.js        # http://localhost:3000/users

# TP2 uses the dependencies installed for TP1
cd "../TP2 middleware"
export MONGO_URI="your MongoDB connection string"
NODE_PATH="../TP1 express/node_modules" node serveur.js
```

## Notes

These are course exercises, not production code. For example, TP2 returns passwords in its responses.
