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

app.get('/personagens', (req, res) => {
  res.send(lista)
})

app.get('/personagens/:id', (req, res) => {
  const id = req.params.id;
  let personagem = lista[id - 1];
  res.send(personagem)
})

app.use(express.json())

app.post('/personagens/', (req, res) => {
  const novoPersonagem = req.body.nome;
  lista.push(novoPersonagem)
  res.send(novoPersonagem)
})

app.put('/personagens/:id', (req, res) => {
  const id = req.params.id;
  const nomeAtualizado=req.body.nome;
  lista[id - 1]= nomeAtualizado;
  res.send("Personagem Atualizado")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})