import { TotalRevenue } from "./calcularFaturamento.js";



function  MediumTicket(carts){

    const revenue = TotalRevenue(carts);
return TotalRevenue(carts) / carts.length;

 

}

export { MediumTicket };