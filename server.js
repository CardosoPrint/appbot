const express = require("express")

const app = express()
app.use(express.json())

app.get("/", (req, res) => {
  res.send("AppBot rodando 🚀")
})

app.post("/webhook", (req, res) => {
  const message = req.body

  console.log("Mensagem recebida:")
  console.log(message)

  res.sendStatus(200)
})

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000")
})