function find_min(array) {
      if (array.length === 0){
          return null;
  }
      let smallest = array[0]; 

      for (let i = 0; i < array.length; i++) {
  
          if (array[i] < smallest){
              smallest = array[i]; 
      }
      
    }
    return smallest;
    
  }

  


module.exports = find_min;
