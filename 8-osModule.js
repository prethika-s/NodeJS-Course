const os = require('os')

//info about the user
console.log(os.userInfo())

//Getting the system up time in seconds
console.log(`The System Uptime is: ${os.uptime()} seconds`)

const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem(),
}
console.log(currentOS)