enum States {
  OPEN = "OPEN",
  CLOSED = "CLOSED",
  HALF_OPEN = "HALF_OPEN",
}

class MyPromise {
  failureCount = 0;
  state = States.CLOSED;
  nextCall = 0;

  threshold = 3;
  maxRetries = 3;
  timeout = 5000;

  halfOpenTrialInProgress = false;

  createApi(apiName: string, delay: number, status: boolean): Promise<string> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (status) {
          resolve(`${apiName} API success ${delay}`);
        } else {
          reject(new Error(`${apiName} API rejected ${delay}`));
        }
      }, delay);
    });
  }

  async execute(api: () => Promise<string>): Promise<string> {
    const isHalfOpen = this.state === States.HALF_OPEN;

    if (this.state === States.OPEN) {
      if (Date.now() < this.nextCall) {
        throw new Error("Circuit is OPEN");
      }

      this.state = States.HALF_OPEN;
    }

    if (this.state === States.HALF_OPEN) {
      if (this.halfOpenTrialInProgress) {
        throw new Error("HALF_OPEN trial already in progress");
      }

      this.halfOpenTrialInProgress = true;
    }

    let retryCount = 0;

    try {
      while (true) {
        try {
          const response = await api();

          this.state = States.CLOSED;
          this.failureCount = 0;
          this.nextCall = 0;
          return response;
        } catch (err) {
          if (retryCount >= this.maxRetries) {
            throw err;
          }

          retryCount++;

          console.log(`Retry attempt: ${retryCount}`);
        }
      }
    } catch (err) {
      this.failureCount++;

      if (isHalfOpen || this.failureCount >= this.threshold) {
        this.state = States.OPEN;
        this.nextCall = Date.now() + this.timeout;
      }

      throw err;
    } finally {
      if (isHalfOpen || this.state === States.HALF_OPEN) {
        this.halfOpenTrialInProgress = false;
      }
    }
  }
}

// Usage
const breaker = new MyPromise();

async function test() {
  try {
    const res = await breaker.execute(() =>
      breaker.createApi("api1", 1000, false),
    );

    console.log(res);
  } catch (err) {
    console.error((err as Error).message);
    console.log("Circuit state:", breaker.state);
    console.log("Failure count:", breaker.failureCount);
  }
}

test();
