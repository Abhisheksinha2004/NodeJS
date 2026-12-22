const name = process.argv[2];
const hours=new Date().getHours();
// console.log("Hours",hours);

function getGreetings(hours)
{
    if(hours<4||hours>19) return "Good night";
    if(hours<12) return "Good morning";
    if(hours<16) return "Good afternoon";
    return "Good evening";
}
const greetings=getGreetings(hours);

console.log(`${greetings},${name}!`);