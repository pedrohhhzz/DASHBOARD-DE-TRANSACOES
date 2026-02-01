function BestSellingProduct(carts) {
    let productSales = {};   //estrutura de acumulação



    //percorre carrinhos e produtos, acumulação
for (const cart of carts) {
    for (const product of cart.products) {
        const title = product.title;
        const quantity = product.quantity;     

        productSales[title] = (productSales[title] || 0) + quantity;

    }
}   

    //descobrir produto mais vendido

let maxSales = 0;
let bestSellingProduct = null;

for (const title in productSales) {
    if (productSales[title] > maxSales) {
        maxSales = productSales[title];
        bestSellingProduct = title;
    }
}

return { bestSellingProduct, maxSales };
}

export { BestSellingProduct };