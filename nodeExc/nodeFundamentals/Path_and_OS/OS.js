import os from 'node:os'

console.log("CPU architecture", os.arch())

console.log("Free memory of ram in byte", os.freemem(), "byte")
console.log("Free memory of ram in gb", ((os.freemem()/1024)/1024)/1024, "GB"); //check this in task manager

// It return total amount of system memory in bytes
console.log("Total memory:" + os.totalmem)
console.log("Total memory: " + ((os.totalmem()/1024)/1024)/1024, "GB");

//  
console.log('List of network Interfaces: ' + os.networkInterfaces());

console.log('OS default directory for temp files : ' + os.tmpdir());

// return the endianness of system
console.log("Endianness of system: " + os.endianness());

// It returns hostname of system
console.log("Hostname: " + os.hostname());

// It return operating system name
console.log("Operating system name: " + os.type());

// It returns the platform of os
console.log('operating system platform: ' + os.platform());

// It returns the operating systems release.
console.log('OS release : ' + os.release());
