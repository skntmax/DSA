
const myApi = function (apiName, delay, status) {
    return new Promise((res, rej) => {
        setTimeout(() => {
            if (status) {
                res({
                    message: apiName + " resolved",
                    status: true
                });
            } else {
                rej({
                    message: apiName + " rejected",
                    status: false
                });
            }
        }, delay);
    });
};



class CircuitBreaker{
     
    threshold; time; api; failureCount = 0; state = "CLOSED";nextAttempt=0;
    constructor(api, threshold = 3, time=Date.now()) {
        this.threshold = threshold
        this.api = api 
        this.time = time 
        this.nextAttempt = 0;
    }

    async execute() {
    
        if (this.state == "OPEN") {
            if (Date.now() < this.nextAttempt) {
                throw new Error("Circuit is OPEN. Request blocked!")
            }
            this.state = "HALF_OPEN"
              console.log("Circuit changed to HALF_OPEN");
        }
        try {
            let response = await this.api()
            if (response.status) {
                this.state = "CLOSED"
                this.failureCount = 0
                return response
            } 
            // if (!response.state) {
            //     this.failureCount++
            // }
            
        } catch (err) {
            this.failureCount++;
            console.log("failure count>>", this.failureCount);
            if ( this.failureCount >= this.threshold || this.state === "HALF_OPEN" ) {
                this.state = "OPEN"
                this.nextAttempt = Date.now()+this.time
            }
          }
    }
}

let api1 = ()=> myApi("api1", 1000, false)

// api1.then(res => {
//     console.log("then block ,",res);
// }).catch(err => {
//     console.log("catch block",  err);
// })

let newApiCall = new CircuitBreaker(api1, 5, Date.now())

async function test() {
       //executing 1 by one 
        await newApiCall.execute()
        await newApiCall.execute()
        await newApiCall.execute()
        await newApiCall.execute()
    }

    test()