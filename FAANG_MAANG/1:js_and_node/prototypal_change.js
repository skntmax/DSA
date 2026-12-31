
Array.prototype.myMap = function (cb) {
     let res = []
    for (let i = 0; i < this.length; i++) {
          res.push(cb(this[i], i , this  )) 
    }
    return  res 
}



Array.prototype.myFilter = function (cb) {
     let res = []
    for (let i = 0; i < this.length; i++) {
        if (cb(this[i], i, this)) {
             res.push(this[i]) 
        }  
    }
    return  res 
}


Array.prototype.myReduce = function (cb, init) {
    let acc = arguments.length >= 2 ? init: this[0] 
    for (let i = 0; i < this.length; i++) {
            acc = cb(acc,this[i], i, this)
    }
    return acc 
    
}


    function outerFn() {
        let count = 0
    
        function innerFunt() {
            count++
            console.log("count is ", count);
        }

        return innerFunt
    }

    // let newFn = outerFn()
    // newFn()
    // newFn()
    // newFn()
    // newFn()
    // newFn()


    function myPromise(delay) {
    
        return new Promise((res, rej) => {
            if (true) {
                setTimeout(() => {
                    res("promise got success")
                }, delay)
             
            } else {
                setTimeout(() => {
                    res("promise got rejected")
                }, delay)
            }
        })
    }

    // parallel asyn call 
    let p1 = myPromise(1000)
    let p2 = myPromise(2000)
    let p3 = myPromise(3000)
    let p4 = myPromise(4000)
    let p5 = myPromise(5000)

    // let res =  await Promise.all([p1,p2,p3,p4,p5])




    // concurrent promise 
    // p1.then(res => {
    //     console.log(res);
    //     p2.then(res2 => {
    //         console.log(res2);
    //         p3.then(res3 => {
    //              console.log(res3);
    //         })
    //     })
    // })



    // console.log(res);


    // console.log( [1,2,3,4].myMap(ele=> ele*2))
    // console.log( [1,2,3,4].myFilter(ele=> ele>1))
    console.log([1, 2, 3, 4].myReduce((acc, ele) => acc * ele,1))
