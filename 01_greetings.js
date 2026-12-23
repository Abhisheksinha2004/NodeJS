export function getGreetings(hours)
{
    if(hours<4||hours>19) return "Good night";
    if(hours<12) return "Good morning";
    if(hours<16) return "Good afternoon";
    return "Good evening";
}

// Common js->Old

// module.exports=getGreetings;

//ESM
// export default getGreetings;->only one thing can be exported

//to export multiple things->use named export