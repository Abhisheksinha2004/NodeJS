import os from 'node:os'
import chalk from 'chalk'

function monitor()
{


    const oldCpus=os.cpus()

    setTimeout(()=>{
        const newCpus=os.cpus();

        const usage=newCpus.map((cpu,i)=>
        {
            return{
                core:i,
                usage:calculateCPU(oldCpus[i],newCpus[i])+'%',
            }
        })
        console.clear();
        console.log(chalk.bgMagenta(`==========SYSTEMPULSE==========`));

        console.table(usage);


        const usedMemory=(os.totalmem()-os.freemem())/(1024*1024*1024);

        console.log(
            'Memory used:',usedMemory>6.79 ? chalk.redBright(`${usedMemory} GB / ${os.totalmem()/(1024*1024*1024)} GB`) : chalk.greenBright(`${usedMemory} GB / ${os.totalmem()/(1024*1024*1024)} GB`)
        )
        // console.log(`Memory used:${usedMemory} GB / ${os.totalmem()/(1024*1024*1024)} GB`);
        

    },1000)
}


function calculateCPU(oldCpus,newCpus){
    const oldTotal=Object.values(oldCpus.times).reduce((a,b)=>a+b);
    const newTotal=Object.values(newCpus.times).reduce((a,b)=>a+b);

    const idle=newCpus.times.idle-oldCpus.times.idle;
    const total=newTotal-oldTotal;
    const used=total-idle;

    return ((100*used)/total).toFixed(1);
}

setInterval(monitor,1000);