"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pedidosIniciais = [
    {
        id: 1,
        cliente: "Mariana Silva",
        valor: 150.0,
        status: "pago",
    },
    {
        id: 2,
        cliente: "Carlos Eduardo",
        valor: 89.9,
        status: "pendente",
    },
    {
        id: 3,
        cliente: "Fernanda Costa",
        valor: 320.5,
        status: "cancelado",
    },
    {
        id: 4,
        cliente: "Lucas Oliveira",
        valor: 45.0,
        status: "pago",
    },
];
// Pessoa 2 (Cadastro) - Criar novo pedido
function criarPedido(cliente, valor) {
    const proximoId = pedidosIniciais.length > 0
        ? Math.max(...pedidosIniciais.map((pedido) => pedido.id)) + 1
        : 1;
    const novoPedido = {
        id: proximoId,
        cliente,
        valor,
        status: "pendente",
    };
    pedidosIniciais.push(novoPedido);
    return novoPedido;
}
//# sourceMappingURL=base.js.map