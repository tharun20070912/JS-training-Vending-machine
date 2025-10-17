var products_r1 = [
    { cd: "A1", name: "Kit-Kat", Quantity: 15, inCart: 0, price: 20, links: "./images/kitkatgen.png", },
    { cd: "A2", name: "Dairy milk", Quantity: 15, inCart: 0, price: 40, links: "./images/dairymilk.png" },
    { cd: "A3", name: "Toblerone", Quantity: 15, inCart: 0, price: 120, links: "./images/tobleronegen.png" },
    { cd: "A4", name: "Munch", Quantity: 15, inCart: 0, price: 15, links: "./images/munchgen.png" },
    { cd: "A5", name: "Munch red", Quantity: 15, inCart: 0, price: 15, links: "./images/munchgen.png" },
     { cd: "A6", name: "candy man", Quantity: 15, inCart: 0, price: 15, links: "./images/munchgen.png" },
    { cd: "A7", name: "eclaris", Quantity: 15, inCart: 0, price: 15, links: "./images/munchgen.png" }

];

var products_r2 = [
    { cd: "B1", name: "Bingo", Quantity: 15, inCart: 0, price: 20, links: "./images/bingogen1.png" },
    { cd: "B2", name: "Lays", Quantity: 15, inCart: 0, price: 5, links: "./images/laysgen.png" },
    { cd: "B3", name: "Pringles", Quantity: 15, inCart: 0, price: 100 },
    { cd: "B4", name: "A1 Chips", Quantity: 15, inCart: 0, price: 20 }
    
];

var products_r3 = [
    { cd: "C1", name: "Cavins", Quantity: 15, inCart: 0, price: 35 },
    { cd: "C2", name: "Cold Boost", Quantity: 15, inCart: 0, price: 40 },
    { cd: "C3", name: "Paper boat", Quantity: 15, inCart: 0, price: 40 },
    { cd: "C4", name: "Rose Milk", Quantity: 15, inCart: 0, price: 25 }
];

var products_r4 = [
    { cd: "D1", name: "Coke 750ml", Quantity: 15, inCart: 0, price: 45 },
    { cd: "D2", name: "Sprite 750ml", Quantity: 15, inCart: 0, price: 40 },
    { cd: "D3", name: "Fanta 500ml", Quantity: 15, inCart: 0, price: 30 },
    { cd: "D4", name: "Sting", Quantity: 15, inCart: 0, price: 30 }
];

var mycart = { total: 0, products: [] }

let r1len = products_r1.length; console.log(r1len + "r1");
let r2len = products_r2.length; console.log(r2len + "r2");
let r3len = products_r3.length; console.log(r3len + "r3");
let r4len = products_r4.length; console.log(r4len + "r4");

function prd_display() {
    for (let i = 1; i <= r1len; i++) {
        let rownum = 1;
        let idname2 = 'AAA' + i.toString();
        let idname1 = 'AA' + i.toString();
        let idname = 'A' + i.toString();
        let product = products_r1[i - 1];
        document.getElementById('row1').innerHTML+='<div id="'+idname+'" class="prdcrd"></div>';
        let disp = document.getElementById(idname);
        disp.innerHTML +='<h1>' + product.name + '</h1><hr>' +
            '<img src="' + product.links + '">' + '<h4 style="margin-top:-10px;margin-bottom:-5px;margin-left:15px;">Price:' + product.price + '</h4>' +
            '<div class="prdfooter">' +
            '<button class="addbt" onclick="cart(' + i + ',' + rownum + ',-1)">-</button>' +
            '<h4 class="numofprd"><span id="' + idname1 + '"></span></h4>' +
            '<button class="subbt" onclick="cart(' + i + ',' + rownum + ',1)">+</button>' + '<h4>Remaining:<span id="' + idname2 + '"></span></h4>' +
            '</div>';
        document.getElementById('AA' + i).innerHTML = product.inCart;
        document.getElementById('AAA' + i).innerHTML = product.Quantity;

    }

    for (let i = 1; i <= r2len; i++) {
        let rownum = 2;
        let idname2 = 'BBB' + i.toString();
        let idname1 = 'BB' + i.toString();
        let idname = 'B' + i.toString();

        let product = products_r2[i - 1];
        document.getElementById('row2').innerHTML+='<div id="'+idname+'" class="prdcrd"></div>';
        let disp = document.getElementById(idname);
        disp.innerHTML += '<h1>' + product.name + '</h1><hr>' +
            '<img src="' + product.links + '">' + '<h4 style="margin-top:-10px;margin-bottom:-5px;margin-left:15px;">Price:' + product.price + '</h4>' +
            '<div class="prdfooter">' +
            '<button class="addbt" onclick="cart(' + i + ',' + rownum + ',-1)">-</button>' +
            '<h4 class="numofprd"><span id="' + idname1 + '"></span></h4>' +
            '<button class="subbt" onclick="cart(' + i + ',' + rownum + ',1)">+</button>' + '<h4>Remaining:<span id="' + idname2 + '"></span></h4>' +
            '</div>';
        document.getElementById('BB' + i).innerHTML = product.inCart;
        document.getElementById('BBB' + i).innerHTML = product.Quantity;
    }

    for (let i = 1; i <= r3len; i++) {
        let rownum = 3;
        let idname2 = 'CCC' + i.toString();
        let idname1 = 'CC' + i.toString();
        let idname = 'C' + i.toString();

        let product = products_r3[i - 1];
        document.getElementById('row3').innerHTML+='<div id="'+idname+'" class="prdcrd"></div>';
        let disp = document.getElementById(idname);
        disp.innerHTML += '<h1>' + product.name + '</h1><hr>' +
            '<img src="' + product.links + '">' + '<h4 style="margin-top:-10px;margin-bottom:-5px;margin-left:15px;">Price:' + product.price + '</h4>' +
            '<div class="prdfooter">' +
            '<button class="addbt" onclick="cart(' + i + ',' + rownum + ',-1)">-</button>' +
            '<h4 class="numofprd"><span id="' + idname1 + '"></span></h4>' +
            '<button class="subbt" onclick="cart(' + i + ',' + rownum + ',1)">+</button>' + '<h4>Remaining:<span id="' + idname2 + '"></span></h4>' +
            '</div>';
        document.getElementById('CC' + i).innerHTML = product.inCart;
        document.getElementById('CCC' + i).innerHTML = product.Quantity;
    }

    for (let i = 1; i <= r4len; i++) {
        let rownum = 4;
        let idname2 = 'DDD' + i.toString();
        let idname1 = 'DD' + i.toString();
        let idname = 'D' + i.toString();
        let product = products_r4[i - 1];
        document.getElementById('row4').innerHTML+='<div id="'+idname+'" class="prdcrd"></div>';
        let disp = document.getElementById(idname);
        disp.innerHTML += '<h1>' + product.name + '</h1><hr>' +
            '<img src="' + product.links + '">' + '<h4 style="margin-top:-10px;margin-bottom:-5px;margin-left:15px;">Price:' + product.price + '</h4>' +
            '<div class="prdfooter">' +
            '<button class="addbt" onclick="cart(' + i + ',' + rownum + ',-1)">-</button>' +
            '<h4 class="numofprd"><span id="' + idname1 + '"></span></h4>' +
            '<button class="subbt" onclick="cart(' + i + ',' + rownum + ',1)">+</button>' + '<h4>Remaining:<span id="' + idname2 + '"></span></h4>' +
            '</div>';
        document.getElementById('DD' + i).innerHTML = product.inCart;
        document.getElementById('DDD' + i).innerHTML = product.Quantity;
    }

}
prd_display()

function cart(x, y, z) {
    const productarrays = [products_r1, products_r2, products_r3, products_r4];
    const idname1 = ['AA', 'BB', 'CC', 'DD'];
    const idname2 = ['AAA', 'BBB', 'CCC', 'DDD'];

    let product = productarrays[y - 1][x - 1];
    console.log(product.Quantity)
    let maxStock =  15;//maximum value of stock

    if (product.Quantity == 0 && z === 1 || product.inCart == 0 && z === -1) {
        alert("Invalid operation");
    }
    else {
        product.inCart += z;
        if (product.inCart < 0) product.inCart = 0;
        else if (product.inCart > maxStock) product.inCart = maxStock;

        product.Quantity -= z;
        if (product.Quantity < 0) product.Quantity = 0;
        else if (product.Quantity > maxStock) product.Quantity = maxStock;

        productarrays[y - 1][x - 1] = product;

        if (z === 1) mycart.total += product.price;
        else if (z === -1 && mycart.total != 0 && product.inCart >= 0) mycart.total -= product.price;

        if (mycart.total < 0) mycart.total = 0;

        document.getElementById(idname1[y - 1] + x).innerHTML = product.inCart;
        document.getElementById(idname2[y - 1] + x).innerHTML = product.Quantity;
        document.getElementById('totals').innerHTML = "MY CART TOTAL: ₹" + mycart.total;

        let index = mycart.products.findIndex(item => item.cd === product.cd);
        if (index !== -1) {
            // prodect already available
            mycart.products[index].inCart = product.inCart;
        }
        else {
            // if Product not found 
            mycart.products.push({
                cd: product.cd,
                name: product.name,
                inCart: product.inCart,
                price: product.price,
                Quantity: product.Quantity
            });
        }

        carttotal();
    }
}

function carttotal() {
    document.getElementById('lists').innerHTML = '';
    for (let k = 0; k < mycart.products.length; k++) {
        let disp = mycart.products[k];
        console.log(disp)
        let name = disp.name;
        let price = disp.price;
        let inCart = disp.inCart;
        let prdtot = disp.price * disp.inCart;
        let cd = disp.cd;
        if (disp.inCart == 0) {
            continue;
        } 
        else {
            document.getElementById('lists').innerHTML += '<h3>Name: ' + name + " || Price per unit: " + price + " || x" + inCart + " || product total:" + prdtot + ' || Product code: ' + cd + '</h3>';
        }
    }
}


function cash() {
    console.log(mycart)
    let a = confirm("Confirm Payment");
    alert("payment successful");
    afterpay();

}

function coupcode() {
    incoup = document.getElementById('coup').value;
    let coupcode = "987";
    if (incoup == coupcode) {
        alert("Coupen code applied");
        mycart.total -= mycart.total / 100 * 10;
        document.getElementById('totals').innerHTML = "MY CART TOTAL: ₹" + mycart.total;
    }
    else {
        alert("Coupen is incorrect");
    }
}

function payment() {
    let password = "123456";
    let passin = prompt("Enter you 6 digit pin");
    if (passin == password) {
        afterpay();
        alert("Transation of rs." + mycart.total + "has been completed Successfully!");
}
}

function afterpay() {
     mycart.total = 0;
    document.getElementById('totals').innerHTML = "MY CART TOTAL: ₹" + mycart.total;
    mycart.products = [];
    document.getElementById('lists').innerHTML =mycart.products;


    for(let i=1;i<=r1len;i++){
    products_r1[i-1].inCart = 0;
    document.getElementById('AA' + i).innerHTML = products_r1[0].inCart;
    }
    for(let i=1;i<=r2len;i++){
    products_r2[i-1].inCart = 0;
    document.getElementById('BB' + i).innerHTML = products_r2[0].inCart;
    }
    for(let i=1;i<=r3len;i++){
    products_r3[i-1].inCart = 0;
    document.getElementById('CC' + i).innerHTML = products_r3[0].inCart;
    }
    for(let i=1;i<=r1len;i++){
    products_r4[i-1].inCart = 0;
    document.getElementById('DD' + i).innerHTML = products_r4[0].inCart;
    }
}
