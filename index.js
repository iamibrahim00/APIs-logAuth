function checkUserLoggedIn(isLoggedIn){
    return new Promise((resolve,reject)=>{
        if(isLoggedIn){
            resolve(true)
        }else{
            reject(false)
        }
    })
}

checkUserLoggedIn(false).then((result)=>{
    console.log("Promise Resolved",result)
}).catch((error)=>{
    console.log("Promise failed",error)

})