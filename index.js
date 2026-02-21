const express = require('express')
const { PrismaClient } = require('@prisma/client')

const app = express()
const prisma = new PrismaClient()

app.use(express.json())

app.get('/products', async (req, res) => {
  const products = await prisma.product.findMany()
  res.json(products)
})

app.listen(3000, () => console.log('Serveur démarré sur http://localhost:3000'))