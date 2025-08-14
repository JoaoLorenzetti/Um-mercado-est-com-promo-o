const frm = document.querySelector("form")
const resp1 = document.querySelector("h3")
const resp2 = document.querySelector("h4")

frm.addEventListener("submit", (e) => {
    const produto = frm.inProduto.value
    const valor = Number(frm.inPreco.value)

    desconto = valor * 0.50
    promocao = (valor * 2) + desconto

    resp1.innerText = `${produto} - Promoção: Leve 3 por R$: ${promocao.toFixed(2)}`
    resp2.innerText = `O terceiro produto custa apenas R$: ${desconto.toFixed(2)}`

    e.preventDefault()
})