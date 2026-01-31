//api dos carrinhos de compras

const url = "https://dummyjson.com/carts";

async function getCarts() {

    try{
        const response = await fetch(url);

        if(!response.ok){
            throw new Error('Network response was not ok' + response.statusText);
        }
        const result = await response.json();
        return result.carts;

    } catch (error){
        console.error("There has been a problem with your fetch operation:", error);
        throw error;
    }



}

export { getCarts };