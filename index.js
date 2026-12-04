function queue(name,time) {
    return new Promise((resolve, reject) => {
        if(typeof(name)==="string"){
            setTimeout(() => {
                resolve(name)
            }, time);
        }else{
            reject("Output Salah!")
        }
    })
}

// queue("John",1500)
// .then((result)=>{ console.log(result); return queue("Ed",2000)})
// .then((result)=>{ console.log(result);return queue("Jane",500)})
// .then((result)=>{ console.log(result)})
// .catch((result)=>{ console.log(result);})

async function callQueue() {
    try {
        const queue1 = await queue("John",1500)
        console.log(queue1)
        const queue2 = await queue("Ed", 2000)
        console.log(queue2)
        const queue3 = await queue("Jane", 500)
        console.log(queue3)
    } catch (err) {
        console.log(err)
    }
}

callQueue()


