import { conect } from "./conect.js";

export async function listarSons() {
  const comando = `Select * from sons_irritantes`

  // query = usar comando no mysql
  // conect = conexão ente api e sql
  let [registros] = await conect.query(comando)
  return registros
}

export async function listarFrases() {
  const comando = `Select * from frases`

  // query = usar comando no mysql
  // conect = conexão ente api e sql
  let [registros] = await conect.query(comando)
  return registros
}

export async function listarObjetos() {
  const comando = `Select * from objetos_perdidos`

  // query = usar comando no mysql
  // conect = conexão ente api e sql
  let [registros] = await conect.query(comando)
  return registros
}

export async function listarLugares() {
  const comando = `Select * from lugares`

  // query = usar comando no mysql
  // conect = conexão ente api e sql
  let [registros] = await conect.query(comando)
  return registros
}

export async function listarEmojis() {
  const comando = `Select * from emojis`

  // query = usar comando no mysql
  // conect = conexão ente api e sql
  let [registros] = await conect.query(comando)
  return registros
}

export async function listarReceitas() {
  const comando = `Select * from receitas`

  // query = usar comando no mysql
  // conect = conexão ente api e sql
  let [registros] = await conect.query(comando)
  return registros
}

export async function listarSeries() {
  const comando = `Select * from series_assistidas`

  // query = usar comando no mysql
  // conect = conexão ente api e sql
  let [registros] = await conect.query(comando)
  return registros
}

export async function listarPlantas() {
  const comando = `Select * from plantas`

  // query = usar comando no mysql
  // conect = conexão ente api e sql
  let [registros] = await conect.query(comando)
  return registros
}

export async function listarCafe() {
  const comando = `Select * from cafe_potencia`

  // query = usar comando no mysql
  // conect = conexão ente api e sql
  let [registros] = await conect.query(comando)
  return registros
}

export async function listarTarefas() {
  const comando = `Select * from tarefas_domesticas`

  // query = usar comando no mysql
  // conect = conexão ente api e sql
  let [registros] = await conect.query(comando)
  return registros
}