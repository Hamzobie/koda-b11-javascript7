function queue(name,time) {
    return new Promise((resolve, reject) => {
        if(typeof(name)==="string"){
            setTimeout(() => {
                resolve(console.log(name))
            }, time);
        }else{
            reject(console.log("Output Gagal"))
        }
    })
}

queue("Jhon",1500).then(()=>{return queue("Ed",2000)}).then(()=>{return queue("Jane",500)})


