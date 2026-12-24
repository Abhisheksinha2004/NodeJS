import * as fs from 'node:fs/promises';


async function readFile(pathname)
{
    const data=await fs.readFile(pathname,'utf-8');
    console.log('data',data);
}
readFile('./hello.txt')

async function createFolder(Foldername)
{
    await fs.mkdir(Foldername,{recursive:true});
}

// createFolder('./contents/images/logos');


async function writeToFile(pathname,content='')
{
    await fs.appendFile(pathname,content);
}

async function createFile(pathname,content='')
{
    await fs.writeFile(pathname,content)
}

createFile('./04_fileinfo.txt','get information from this file');

async function deleteFile(filepath)
{
    await fs.unlink(filepath);
}

// deleteFile('./hi.txt');

async function deleteFolder(folderpath)
{
    await fs.rm(folderpath,{recursive:true});
}
// deleteFolder('./contents/images/logos'); logo folder inside the content folder will be deleted


async function getFileInfo(filepath)
{
    const stats=await fs.stat(filepath);
    
    return {
        size:`${(stats.size/1024).toFixed(2)} KB`,
        created:stats.birthtime.toLocaleString(),
        modified:stats.mtime.toLocaleString(),
    }

    console.log(stats);
}

getFileInfo('./04_fileinfo.txt').then((data)=>{
    console.log('data',data);
});


// async function createFile(pathname)
// {
//     try{
//     await fs.writeFile(pathname,'Hello Nodejs!\n');
//     await fs.appendFile(pathname,'Hello Javascript!');
//     }
//     catch(err)
//     {
//         console.log('err',err);
//     }

//     console.log("File Written!");
// }

// createFile('./hi.txt');