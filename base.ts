// Union Type para restringir os valores aceitos no status
 type StatusPedido = "pendente" | "pago" | "cancelado";

// Interface principal do Pedido
 interface Pedido {
  id: number;
  cliente: string;
  valor: number;
  status: StatusPedido;
}

 const pedidosIniciais: Pedido[] = [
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