
import {
    workerData,
    parentPort,
    threadId
} from 'node:worker_threads';

import { performance } from 'node:perf_hooks';

const calculate = (number) => {

    let result = 0;

    for (let i = 0; i < number * 100000; i++) {
        result += i;
    }

    return result;
};

parentPort.on('message', (task) => {

    const startTime = performance.now();

    try {

        const result = calculate(task.number);

        const endTime = performance.now();

        parentPort.postMessage({
            taskId: task.taskId,
            worker: workerData.worker,
            threadId,
            input: task.number,
            result,
            executionTime: `${(endTime - startTime).toFixed(3)} ms`
        });

    } catch (error) {

        parentPort.postMessage({
            taskId: task.taskId,
            error: error.message
        });

    }
});
