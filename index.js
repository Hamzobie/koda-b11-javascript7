function queue(name,time) {
    return new Promise((resolve, reject) => {
        if(typeof(name)==="string"){
            setTimeout(() => {
                resolve(name)
            }, time);
        }else{
            reject(console.log("Output Gagal"))
        }
    })
}

queue("Jhon",1500)
.then((result)=>{ console.log(result); return queue("Ed",2000)})
.then((result)=>{ console.log(result);return queue("Jane",500)})
.then((result)=>{ console.log(result)})
.catch((result)=>{ console.log(result);})


