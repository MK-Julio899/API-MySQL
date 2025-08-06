create database JLzx;
use JLzx;
drop database JLzx;

CREATE TABLE tarefas_domesticas (
	id INT PRIMARY KEY AUTO_INCREMENT,
	tarefa VARCHAR(100)
);

CREATE TABLE cafe_potencia (
	id INT PRIMARY KEY AUTO_INCREMENT,
	nome VARCHAR(50),
	intensidade INT
);

CREATE TABLE plantas (
	id INT PRIMARY KEY AUTO_INCREMENT,
	especie VARCHAR(50),
	precisa_de_sol BOOLEAN
);

CREATE TABLE series_assistidas (
	id INT PRIMARY KEY AUTO_INCREMENT,
	titulo VARCHAR(100),
	temporada_atual INT
);

CREATE TABLE receitas (
	id INT PRIMARY KEY AUTO_INCREMENT,
	nome VARCHAR(100),
	tempo_preparo INT
);

CREATE TABLE emojis (
	id INT PRIMARY KEY AUTO_INCREMENT,
	simbolo CHAR(2),
	significado VARCHAR(50)
);

CREATE TABLE lugares (
	id INT PRIMARY KEY AUTO_INCREMENT,
	nome VARCHAR(100),
	continente VARCHAR(50)
);

CREATE TABLE objetos_perdidos (
	id INT PRIMARY KEY AUTO_INCREMENT,
	nome VARCHAR(50),
	ultima_localizacao VARCHAR(100)
);

CREATE TABLE frases (
	id INT PRIMARY KEY AUTO_INCREMENT,
	texto VARCHAR(255)
);

CREATE TABLE sons_irritantes (
	id INT PRIMARY KEY AUTO_INCREMENT,
	descricao VARCHAR(100),
	nivel_desconforto INT
);

insert into sons_irritantes(
	descricao,
	nivel_desconforto 
)

value 	("bla", 10),
		("bla", 20),
		("bla", 30),
        ("bla", 40),
		("bla", 50);

SELECT * FROM tarefas_domesticas;
SELECT * FROM cafe_potencia;
SELECT * FROM plantas;
SELECT * FROM series_assistidas;
SELECT * FROM receitas;
SELECT * FROM emojis;
SELECT * FROM lugares;
SELECT * FROM objetos_perdidos;
SELECT * FROM frases;
SELECT * FROM sons_irritantes;