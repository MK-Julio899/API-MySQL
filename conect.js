import mysql from 'mysql2/promise'

let conect = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "4321",
  database: "JLzx"

})

export { conect }