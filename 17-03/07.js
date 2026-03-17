let frutas = ["🍎 maça", "🍌 banana", "🍇 uva"]
let indice =frutas.indexOf("🍌 banana")

if (indice ===1) {
    frutas.splice(1,1)
    console.log(frutas)
    console.log("🍌 banana apagada")
} else {
    console.log("fruta não encontrada")
}