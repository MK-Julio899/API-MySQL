import { conect } from "./conect.js";

export async function inserirSons(itens) {
  const comando = `insert into sons_irritantes(
	descricao,
	nivel_desconforto 
) values (?, ?)`

  let [add] = await conect.query(comando, [itens.A, itens.B])
  return add.insertId;
}

export async function inserirFrases(itens) {
  const comando = `insert into frases(
	texto 
) values (?)`

  let [add] = await conect.query(comando, [itens.A])
  return add.insertId;
}

export async function inserirObjetos(itens) {
  const comando = `insert into objetos_perdidos(
	nome,
  ultima_localizacao
) values (?, ?)`

  let [add] = await conect.query(comando, [itens.A, itens.B])
  return add.insertId;
}

export async function inserirLugares(itens) {
  const comando = `insert into lugares(
	nome,
	continente 
) values (?, ?)`

  let [add] = await conect.query(comando, [itens.A, itens.B])
  return add.insertId;
}

export async function inserirEmojis(itens) {
  const comando = `insert into emojis(
	simbolo,
	significado
) values (?, ?)`

  let [add] = await conect.query(comando, [itens.A, itens.B])
  return add.insertId;
}

export async function inserirReceitas(itens) {
  const comando = `insert into receitas(
	nome,
	tempo_preparo
) values (?, ?)`

  let [add] = await conect.query(comando, [itens.A, itens.B])
  return add.insertId;
}

export async function inserirSeries(itens) {
  const comando = `insert into series_assistidas(
	titulo,
	temporada_atual
) values (?, ?)`

  let [add] = await conect.query(comando, [itens.A, itens.B])
  return add.insertId;
}

export async function inserirPlantas(itens) {
  const comando = `insert into plantas(
	especie,
	precisa_de_sol
) values (?, ?)`

  let [add] = await conect.query(comando, [itens.A, itens.B])
  return add.insertId;
}

export async function inserirCafe(itens) {
  const comando = `insert into cafe_potencia(
	nome,
	intensidade
) values (?, ?)`

  let [add] = await conect.query(comando, [itens.A, itens.B])
  return add.insertId;
}

export async function inserirTarefas(itens) {
  const comando = `insert into tarefas_domesticas(
	tarefa
) values (?)`

  let [add] = await conect.query(comando, [itens.A])
  return add.insertId;
}