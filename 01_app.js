// const getGreetings=require('./01_greetings')->common js

//ESM(named export)
import {getGreetings} from './01_greetings.js';

const name = process.argv[2];

const hours=new Date().getHours();
// console.log("Hours",hours);


const greetings=getGreetings(hours);

console.log(`${greetings},${name}!`);


//inbulit module--->os module
// const os=require('node:os')-->Common js way

// import os from 'node:os'-->ESM way

import os from 'node:os';

console.log("CPUS",os.cpus().length);
console.log("Total Memory",os.totalmem()/(1024*1024*1024),"GB")
console.log("Free Memory",os.freemem()/(1024*1024*1024),"GB")
console.log("Uptime",os.uptime()/(60*60),"Hours")
console.log("Hostname",os.hostname())
console.log("User Info",os.userInfo())
console.log("Machine",os.machine())