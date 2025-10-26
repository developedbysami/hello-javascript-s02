// ___PROMISES___ 
// Remember after catch every then will be called no matter what 


// (async()=>{
//     // const user = fetch("https://api.github.com/users/developedbysami")
//     // console.log(user)
//     const sleep =  new Promise((res,rej)=>{
//         setTimeout(()=>res("Resolved Value"),3000)
//     })
//     console.log(sleep)
// })()


// const promise = new Promise((res,rej)=>{
//     res(2)
// })

// promise.then((result)=>{ // every call to then handler inturn returns a promise
//     console.log(result)
//     // return result * 2 // 4 becomes the promises result for the next handler
// }).then((result)=>console.log(result)).catch((err)=>console.log(err))



const cart = [
    {title:"shoes",brand:"calvin klein", price:4999},
    {title:"bag",brand:"ysl", price:9999},
    {title:"glasses",brand:"prada", price:4000},
    {title:"watch",brand:"rolex", price:30000},
    {title:"belt",brand:"hermes", price:999},
]

// 1. create order --> will return prices for payment
// 2. calculate the prices --> return total price and return to the next paymentorder
// 3. show the total price and show the message payed


// function createOrder(cart){
//     let counter = 1
//    return cart.reduce((acc, curr)=>{
//         acc[`price-${counter++}`] = curr.price
//         return acc
//     },{})
// }

// const pricesObj = createOrder(cart)

// function calculatePrices(pricesObj){
//     let sum = 0;
//     for(let key in pricesObj){
//         sum += pricesObj[key]
//     }
//     return sum;
// }
// const totalPrice = calculatePrices(pricesObj)

// function completeOrder(totalPrice){
//     console.log(`Total Cost $${totalPrice}`)
//     console.log("Order placed successfully!")
// }

// completeOrder(totalPrice)

// LOOK THE UPPER 3 FUNCTIONS ARE IN SYNC THEY NEED EACH OTEHR TO FULLFILL FIRST IN 
// ORDER TO WORK PROPERLY 

// WHAT IF ANY OF THEM IS ASYNC ?

function createOrder(cart, calculatePrices) {
    let counter = 1;
    
    const pricesObj = cart.reduce((acc, curr) => {
      acc[`price-${counter++}`] = curr.price;
      return acc;
    }, {});
    return calculatePrices(pricesObj, 
        function(totalPrice){
               return {
                totalPrice: `Total Cost $${totalPrice}`,
                text: "Order placed successfully!"
            }
           })
  }

const result = createOrder(cart,
    function(pricesObj, completeOrder){
        let sum = 0;
        for(let key in pricesObj){
            sum += pricesObj[key]

        }
       return completeOrder(sum, function(){
        console.log("Success")
       })   
    })

console.log(result) // flows to right
