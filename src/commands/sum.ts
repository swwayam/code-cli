export const sum = (args: string[]) => {
  let total = 0
  for(const num of args){
   const temp = parseInt(num)

   if(Number.isNaN(temp)){
        console.log("Invalid parameters, Parameters must be a number");
        return
   }

   total += temp
  }

  console.log(`Total = ${total}`);
  
};
