// Modules - Allow us to split a larger code to smaller parts and allows the code to be more structured
// Modules - encapsulated code(only share minimum)
// Common js, every file in node is module by default

const names = require('./4-myFirstModule.js')
const sayHii = require('./5-utilsFunction.js')
const sixExports = require('./6-alternativeSyntax.js')

//Executing the mind grenade here
require('./7-mindGrenade.js')

console.log(sixExports.things)
console.log(sixExports.person)

sayHii(names.john)
sayHii(names.peter)
sayHii('Susan')