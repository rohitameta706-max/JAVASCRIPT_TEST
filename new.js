
let user = document.getElementById(user_id);
let id = document.getElementById(id);
let title = document.getElementById(status_here);

async function This_api() {
   try{ 
    const response = await fetch("https://jsonplaceholder.typicode.com/todos"); 

    if(response.ok){
      console.log("Api accessed");
    }else{
        console.log("API failed");
    }

    for (const of ) {
        
    }
    }catch(err){
        console.log("error",err)
    }
};
   

