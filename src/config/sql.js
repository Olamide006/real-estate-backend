import mysql from "mysql2/promise"

const SQL = await mysql.createConnection({
    host:'localhost',
    user:"root",
    password:"olamide12345",
    database:"realestate"
})

export default SQL;
