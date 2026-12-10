let Flowers:string [] =["Rose", "Lotus" , "Jasmine" , "Lily"];
Flowers.unshift("Marigold");
console.log("length of flowers " + Flowers.length);
for(let f in Flowers)
{
    console.log(Flowers[f]);
}