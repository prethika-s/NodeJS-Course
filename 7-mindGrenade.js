// when a code is imported it is actually invoked

const a = 10
const b = 15

const sumThisUp = (()=>{
    console.log(`The added sum is: ${a+b}`)
})

sumThisUp() 