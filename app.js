//npm - global command, comes with node
// npm --version

//local dependency 
// npm i <packageName>

//global dependency
//npm install -g <packageName>

//package.json - manifest files(stores important info about the project)
//manual approach(create package.json in the root, create properties etc)
//npm init(step by step, press enter to skip)
//npm init -y(everything default)

const lodash = require('lodash');

const items = [1,[2,[3,[4]]]]
const newItems = lodash.flattenDeep(items);
console.log(newItems);