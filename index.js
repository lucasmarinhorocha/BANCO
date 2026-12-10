const express = require("express");
const path = require("path");
const sqlite3 = require("sqlite3")


const app = express();

const db = new sqlite3.Database("Protudos.db");

// Trecho onde disponibiliza uma pasta chamada public
app.use(express.static(path.join(__dirname, "public")));


    db.run(`CREATE TABLE IF NOT EXISTS PEDIDOS(
        ID INTEGER PRIMARY KEY AUTOINCREMENT, 
        HAMBURGUER INTEGER,
        REFRIGERANTE INTEGER,
        BATATA INTEGER,
        COMBO INTEGER,
        NOME VARCHAR,
        PRONTO BOOLEAN,
        VALOR FLOAT,
        RETIRADO BOOLEAN)`);


app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});


app.get("/save/:hamb/:refr/:bata/:comb/:nome",(req,res) =>{
var hamb = req.params.hamb;
var refr = req.params.refr;
var bata = req.params.bata;
var comb = req.params.comb;
var nome = req.params.nome;
db.run(`INSERT INTO PEDIDOS (HAMBURGUER,REFRIGERANTE,BATATA,COMBO,NOME,PRONTO,VALOR,RETIRADO) VALUES(${hamb},${refr},${bata},${comb},${nome},0,"00.00",0)`
    , (err) => {
        if(err) res.send(err);
        else res.send("Pedido salvo com sucesso");
    }
)
} )


app.listen(3000, console.log("Api rodando!"));
