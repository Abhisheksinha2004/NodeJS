import * as fs from 'node:fs'


function createFile(pathname){

    //pathname->location where file will be created 
    //we can create file either in the current directory or at specific location by passing the path in the pathname
    
    //sync APIs
    // fs.writeFileSync(pathname,'Hello Nodejs!\n');
    // fs.appendFileSync(pathname,'Hello Javascript');

//async APIs
fs.writeFile(pathname,"'Hello Nodejs!\n",(err)=>{
    if (err){
        console.log('something went wrong while creating the file.');
        return;
    }


fs.appendFile(pathname,"'Hello Javascript!\n",(err)=>{
    if (err){
        console.log('something went wrong while creating the file.');
        return;
    }
    console.log('File has been created aynchronously2.');
});

    console.log('File has been created aynchronously1.');
});


 console.log("File operation done!");
    

}

createFile('./hello.txt');