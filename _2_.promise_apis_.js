// 1. Promise.all() 2. Promise.settled() 3. Promise.race() 4. Promise.any()

// 1. Promise.all()
// Waits for all promises to be fulfilled.
// If any promise is rejected, it immediately rejects with that error 
// (and ignores the remaining results).

// 2. Promise.allSettled()
// Waits for all promises to settle (either fulfilled or rejected).
// Returns an array of results describing the outcome of each promise.
// Note-> as said returns object okay

// 3. Promise.race()
// Returns the result of the first promise that settles (fulfilled or rejected).
// The rest are ignored once one settles.

// 4. Promise.any()
// Waits for the first promise to be fulfilled (resolved).
// If all promises are rejected, it rejects with an AggregateError 
// containing all rejection reasons.
// aggregateErorr all Promises were rejected


const p1 = new Promise((res,rej)=>setTimeout(() => {
    rej("Value 1 Error")
    // res("Value 1")
}, 1000))

const p2 = new Promise((res,rej)=>setTimeout(() => {
    rej("Value 2 Error")
    // res("Value 2")
}, 2000))


const p3 = new Promise((res,rej)=>setTimeout(() => {
    rej("Value 3 Error")
    // res("Value 3")
}, 3000))


// Promise.all([p1,p2,p3]).then((values)=>{
//     console.log(values)
// })
// .catch((err)=>console.log(err))


// Promise.allSettled([p1,p2,p3])
// .then((result) => {
//     console.log(result)
// }).catch((err) => {
//     console.log(err)
// });


// Promise.race([p1,p2,p3])
// .then((result) => {
//     console.log(result)
// }).catch((err) => {
//     console.error(err)
// });



Promise.any([p1,p2,p3])
.then((result) => {
    console.log(result)
}).catch((err) => {
    console.error(err)
    console.log(err.errors)
});