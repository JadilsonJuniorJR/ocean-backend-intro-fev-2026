const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello Word!')
})

app.get('/oi', (req, res) => {
  res.send('Ola mundo!')
})


const lista = ['Rick Sanchez', 'Morty Smith', 'Beth Smith']

app.get('/personagens',(req,res)=>{
  res.send(lista)
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})