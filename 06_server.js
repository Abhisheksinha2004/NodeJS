import {createServer} from 'node:http';
// import fs from 'node:fs/promises';
import fs from 'node:fs';
import fsPromises from 'node:fs/promises'

const server = createServer(async (req, res) => {
    console.log('Request received...');
//routing->
    // res.end('Hello from Node Js Server!');
if (req.url=='/'){
     res.writeHead(200,{'content-type':'text/html'});

    //  const data= await fs.readFile('./06_server.html')
    // res.end('<h1>Hello from Node Js Server!</h1>');


    // using the concept of streaming to read the large file in chunks and send it to the client
    const dataStream=fs.createReadStream('./06_server.html');

    //dataStream.pipe(res)

    dataStream.on('data',(chunk)=>{
        res.write(chunk);
    });

    dataStream.on('end',()=>{
      res.end();
    })
   
} 
else if (req.url=='/about')
{
     res.writeHead(200,{'content-type':'text/html'});

    res.end('<h1>This is About page</h1>');
}

else if(req.url=='/expenses')
{






    if(req.method=='POST')
    {
        //read data from request
         let buff='';
        req.on('data',(chunk)=>{
            buff=buff+chunk.toString()
        });

        req.on('end', async()=>{
           const data= await fsPromises.readFile('./db.json')

            const dbData=JSON.parse(data)
            dbData.push(JSON.parse(buff))

            await fsPromises.writeFile('./db.json',JSON.stringify(dbData,null,2));

            res.end('OK')
        })

        //store it in json database
    }
    else if(req.method=='GET')
    {
        // Read data from json db

        const data=await fsPromises.readFile('./db.json');
        res.end(data);
        // Return the data to client
    }
}
   
});

server.listen(3000,()=>{
    console.log('Server is listening on port 3000');
});