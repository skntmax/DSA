let str ="abc" 


function subset(p , up) {
    
    if(up=="") {
        console.log(p);
        return 
    }

    let ch =  up[0]
    subset(p+ch , up.substr(1,) )
    subset(p , up.substr(1,) )
}



// processes and unprocessed
function subsetReturn(p , up) {
    if(up=="") {
        console.log("up found");
        return [p]
    }

    let ch =  up[0]
    let leftAns = subsetReturn(p+ch , up.substr(1,) ) // taking 
    let rightAns = subsetReturn(p , up.substr(1,) ) //  not taking 
   return [...leftAns, ...rightAns];
}

 subsetReturn("", str)