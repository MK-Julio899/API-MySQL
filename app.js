import express from 'express'
import { listarCafe,listarEmojis,listarFrases,listarLugares,listarObjetos,listarPlantas,listarReceitas,listarSeries,listarSons,listarTarefas } from './listar.js';
import { inserirCafe, inserirEmojis, inserirFrases, inserirLugares, inserirObjetos, inserirPlantas, inserirReceitas, inserirSeries, inserirSons, inserirTarefas } from './adicionar.js';
const server = express()

server.use(express.json())

/* LISTAR LISTAS */

server.get("/listar/sons", async (req, resp) => {
  let mostrar = await listarSons()
  resp.send(mostrar)
}) 

// GET http://localhost:6666/listar/sons

server.get("/listar/frases", async (req, resp) => {
  let mostrar = await listarFrases()
  resp.send(mostrar)
}) 

// GET http://localhost:6666/listar/frases

server.get("/listar/objetos", async (req, resp) => {
  let mostrar = await listarObjetos()
  resp.send(mostrar)
}) 

// GET http://localhost:6666/listar/objetos

server.get("/listar/lugares", async (req, resp) => {
  let mostrar = await listarLugares()
  resp.send(mostrar)
}) 

// GET http://localhost:6666/listar/lugares

server.get("/listar/emojis", async (req, resp) => {
  let mostrar = await listarEmojis()
  resp.send(mostrar)
}) 

// GET http://localhost:6666/listar/emojis

server.get("/listar/receitas", async (req, resp) => {
  let mostrar = await listarReceitas()
  resp.send(mostrar)
}) 

// GET http://localhost:6666/listar/receitas

server.get("/listar/series", async (req, resp) => {
  let mostrar = await listarSeries()
  resp.send(mostrar)
}) 

// GET http://localhost:6666/listar/series

server.get("/listar/plantas", async (req, resp) => {
  let mostrar = await listarPlantas()
  resp.send(mostrar)
}) 

// GET http://localhost:6666/listar/plantas

server.get("/listar/cafe", async (req, resp) => {
  let mostrar = await listarCafe()
  resp.send(mostrar)
}) 

// GET http://localhost:6666/listar/cafe

server.get("/listar/tarefas", async (req, resp) => {
  let mostrar = await listarTarefas()
  resp.send(mostrar)
}) 

// GET http://localhost:6666/listar/tarefas











/* ADICIONAR NA LISTA */

server.post("/inserir/sons", async (req, resp) => {
  let itens = req.body
  let id = await inserirSons(itens)

  resp.send({novoID: id})
})

// POST http://localhost:6666/inserir/sons

server.post("/inserir/frases", async (req, resp) => {
  let itens = req.body
  let id = await inserirFrases(itens)

  resp.send({novoID: id})
})

// POST http://localhost:6666/inserir/frases

server.post("/inserir/objetos", async (req, resp) => {
  let itens = req.body
  let id = await inserirObjetos(itens)

  resp.send({novoID: id})
})

// POST http://localhost:6666/inserir/objetos

server.post("/inserir/lugares", async (req, resp) => {
  let itens = req.body
  let id = await inserirLugares(itens)

  resp.send({novoID: id})
})

// POST http://localhost:6666/inserir/lugares

server.post("/inserir/emojis", async (req, resp) => {
  let itens = req.body
  let id = await inserirEmojis(itens)

  resp.send({novoID: id})
})

// POST http://localhost:6666/inserir/emojis

server.post("/inserir/receitas", async (req, resp) => {
  let itens = req.body
  let id = await inserirReceitas(itens)

  resp.send({novoID: id})
})

// POST http://localhost:6666/inserir/receitas

server.post("/inserir/series", async (req, resp) => {
  let itens = req.body
  let id = await inserirSeries(itens)

  resp.send({novoID: id})
})

// POST http://localhost:6666/inserir/series

server.post("/inserir/plantas", async (req, resp) => {
  let itens = req.body
  let id = await inserirPlantas(itens)

  resp.send({novoID: id})
})

// POST http://localhost:6666/inserir/plantas

server.post("/inserir/cafe", async (req, resp) => {
  let itens = req.body
  let id = await inserirCafe(itens)

  resp.send({novoID: id})
})

// POST http://localhost:6666/inserir/cafe

server.post("/inserir/tarefas", async (req, resp) => {
  let itens = req.body
  let id = await inserirTarefas(itens)

  resp.send({novoID: id})
})

// POST http://localhost:6666/inserir/tarefas



server.listen(6666, () => console.log("Tá funcionando :)"));
