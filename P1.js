// Spread operator

function add( a,... argsa){
       let s = 0;
      for(let num of argsa){
        s+=num;
      }
      return s;
    }
   
 console.log(add(10,20,30));
    
