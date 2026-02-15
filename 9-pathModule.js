const path = require('path')
// finding the global separator
console.log(path.sep)

// demonstrating the usage of .join()
const filePath = path.join('/content','subfolder','test.txt')
console.log(filePath)

// getting the name of the last location in a path
const base = path.basename(filePath)
console.log(base)

// getting the absolute path
const res = path.resolve(filePath)
console.log(res)