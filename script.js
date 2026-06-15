let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

mostrarPedidos();

function adicionarPedido() {

    let pedido = document.getElementById("pedido").value;
    let produto = document.getElementById("produto").value;
    let cliente = document.getElementById("cliente").value;
    let custo = Number(document.getElementById("custo").value);
    let venda = Number(document.getElementById("venda").value);
    let plataforma = document.getElementById("plataforma").value;
    let status = document.getElementById("status").value;

    if (pedido === "" || produto === "" || cliente === "") {
        alert("Preencha todos os campos.");
        return;
    }

    let lucro = venda - custo;

    let porcentagem = 0;

    if (custo > 0) {
        porcentagem = ((lucro / custo) * 100).toFixed(1);
    }

    let novoPedido = {
        pedido,
        produto,
        cliente,
        custo,
        venda,
        lucro,
        porcentagem,
        plataforma,
        status
    };

    pedidos.push(novoPedido);

    localStorage.setItem("pedidos", JSON.stringify(pedidos));

    limparCampos();

    mostrarPedidos();
}

function mostrarPedidos(listaFiltrada = pedidos) {

    let lista = document.getElementById("listaPedidos");

    lista.innerHTML = "";

    let totalVendido = 0;
    let lucroTotal = 0;
    let totalShopee = 0;

    listaFiltrada.forEach((p, index) => {

        totalVendido += p.venda;
        lucroTotal += p.lucro;

        if (p.plataforma === "Shopee") {
            totalShopee += p.venda;
        }

        lista.innerHTML += `
        <tr>
            <td>${p.pedido}</td>
            <td>${p.produto}</td>
            <td>${p.cliente}</td>
            <td>R$ ${p.venda.toFixed(2)}</td>
            <td>R$ ${p.lucro.toFixed(2)}</td>
            <td>${p.porcentagem}%</td>
            <td>${p.plataforma}</td>
            <td>${p.status}</td>
            <td>
                <button class="excluir" onclick="excluirPedido(${index})">
                    Excluir
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("totalVendido").innerHTML =
        "R$ " + totalVendido.toFixed(2);

    document.getElementById("lucroTotal").innerHTML =
        "R$ " + lucroTotal.toFixed(2);

    document.getElementById("totalShopee").innerHTML =
        "R$ " + totalShopee.toFixed(2);

    document.getElementById("totalPedidos").innerHTML =
        pedidos.length;
}

function excluirPedido(index) {

    if (confirm("Deseja excluir este pedido?")) {

        pedidos.splice(index, 1);

        localStorage.setItem(
            "pedidos",
            JSON.stringify(pedidos)
        );

        mostrarPedidos();
    }
}

function limparCampos() {

    document.getElementById("pedido").value = "";
    document.getElementById("produto").value = "";
    document.getElementById("cliente").value = "";
    document.getElementById("custo").value = "";
    document.getElementById("venda").value = "";
}

document.getElementById("pesquisa").addEventListener("keyup", function () {

    let valor = this.value.toLowerCase();

    let filtrados = pedidos.filter(p =>

        p.pedido.toLowerCase().includes(valor) ||
        p.produto.toLowerCase().includes(valor) ||
        p.cliente.toLowerCase().includes(valor)

    );

    mostrarPedidos(filtrados);

});