import { TotalRevenue } from "../utils/calcularFaturamento.js";
import { MediumTicket } from "../utils/calcularTicketMedio.js";
import { BestSellingProduct } from "../utils/produtoMaisVendido.js";


function generatereport(carts){
const totalRevenue = TotalRevenue(carts);
const mediumTicket = MediumTicket(carts);
const { bestSellingProduct, maxSales } = BestSellingProduct(carts);
const generatedAt = new Date().toLocaleDateString("pt-BR");

return {
    totalRevenue, 
    mediumTicket,
    bestSellingProduct,
    generatedAt
};

}

export { generatereport };