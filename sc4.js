let products = ["non","sut","olma","banan"];
let prices = [3000,12000,8000,10000];

function calculateBill(){

    let total = 0;

    console.log("Mahsulotlar:");

    for(let i=0;i<products.length;i++){

        console.log(products[i] + " - " + prices[i]);

        total += prices[i];

    }

    console.log("----------------");

    console.log("Jami:",total);

}

calculateBill();