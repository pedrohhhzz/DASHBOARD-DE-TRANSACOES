 

function TotalPrice(price, quantity){
    return price * quantity;
}




function TotalRevenue(carts){
    return carts.reduce((totalRevenue, cart) => {
        const cartTotal = cart.products.reduce((cartSum, product) => {
            return cartSum + TotalPrice(product.price, product.quantity);

            
        }, 0);
        return totalRevenue + cartTotal;}, 0);
}

export { TotalRevenue };