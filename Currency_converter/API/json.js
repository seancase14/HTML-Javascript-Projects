// JSON Can be done in javascript:

// {
//     "name"; "Sean Case"
//     "graduationYear"; 2026
// }


// CODE TO GO WITH JSON.html
let allProducts = [];

window.onload = productForm();

function productForm() {
    fetch("https://inst377-lab4-server.vercel.app/api/product/all")
    .then ((res) => res.json())
    .then((products) => {
        allProducts = products;
        let select = document.getElementById("productId");
        products.forEach((product) => {
            select.appendChild(new Option(product.name, product.id))
        })
    })
}

function showProduct() {
    let index = document.getElementById("productId").selectedIndex;
    let product = allProducts[index];

    document.getElementById("result").innerHTML = 
        product['name'] + "<br>$" + product["data"]["price"] + "<br>" + 
        (product["data"]["description"] || "No description available")
}


//NOTES FROM JSON & API LECTURE

// json stringify and parse
let person = {
    "name": "bill",
    "number": 24
}; 
let p_json = JSON.stringify(person);
console.log(p_json);

const data = JSON.parse(p_json);
console.log("stored Name:", data.name);

// can access json data with []: these two lines are the same
console.log("Stored name:", data['name']);
console.log("stored Name:", data.name);

// should use square brackets when you are using a function to get the name of a variable
//ex: 
const data2 = JSON.parse(p_json);
console.log("stored Name:", data[getNameToRetrieve()]);







