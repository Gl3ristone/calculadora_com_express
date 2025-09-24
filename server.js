const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Tá funcionando xuxu beleza!');
});

app.get('/adicao/:A/:B',(req,res) =>{
    let A = parseInt(req.params.A)
    let B = parseInt(req.params.B)
    let soma = A+B
    res.send(`A SOMA DE ${A} + ${B} É IGUAL A ${soma}`)
})

app.get('/subtracao/:A/:B',(req,res) =>{
    let A = parseInt(req.params.A)
    let B = parseInt(req.params.B)
    let subtracao = A-B
    res.send(`A DIFERENÇA DE ${A} - ${B} É IGUAL A ${subtracao}`)
})


app.listen(3000, ()=>{
    console.log('INICIANDO A PANCADA................')
    console.log("http://localhost:3000/")
    console.log('http://localhost:3000/adicao/3/8')
    console.log('http://localhost:3000/subtracao/3/8')
}) 