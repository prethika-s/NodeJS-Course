const {readFileSync, writeFileSync} = require('fs');

const first = readFileSync('./content/first.txt', 'utf8');
console.log(first)

writeFileSync('./content/result-Sync.txt',`I read the text and im writing it here : ${first}`,{flag:'a'})
