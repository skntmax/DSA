
import { Worker } from 'node:worker_threads';
import os from 'node:os';
import path from 'node:path';

export default class WorkerPool {

    constructor(workerFile, poolSize = os.availableParallelism()) {

        this.workerFile = path.resolve(workerFile);
        this.poolSize = poolSize;

        this.workers = [];
        this.taskQueue = [];

        this.taskId = 0;
        this.completedTasks = 0;
        this.totalTasks = 0;

        for (let i = 0; i < poolSize; i++) {
            this.createWorker(i + 1);
        }
    }

    createWorker(id) {

        const worker = new Worker(this.workerFile, {
            workerData: {
                worker: `worker-${id}`
            }
        });

        const workerInfo = {
            worker,
            id,
            busy: false,
            currentTask: null
        };

        this.workers.push(workerInfo);


                worker.on('message', (result) => {

                    const task = workerInfo.currentTask;

                    workerInfo.currentTask = null;
                    workerInfo.busy = false;

                    if (result.error) {

                        task?.reject(new Error(result.error));

                    } else {

                        console.log('\n========== WORKER RESULT ==========');

                        console.table({
                            'Worker': result.worker,
                            'Thread ID': result.threadId,
                            'Task ID': result.taskId,
                            'Input': result.input,
                            'Result': result.result,
                            'Execution Time': result.executionTime
                        });

                        task?.resolve(result);

                    }

                    this.completedTasks++;

                    this.processQueue();
                });

                        

        worker.on('error', (error) => {

            console.error(`Worker ${id} error:`, error);

            workerInfo.currentTask?.reject(error);
            workerInfo.currentTask = null;

        });

        worker.on('exit', (code) => {

            console.log(`Worker ${id} exited with code:`, code);

            this.workers = this.workers.filter(
                item => item !== workerInfo
            );

            // Recover tasks if worker exits unexpectedly
            if (code !== 0) {

                const pendingTask = workerInfo.currentTask;

                if (pendingTask) {
                    this.taskQueue.unshift(pendingTask);
                }

                this.createWorker(id);
            }

            this.processQueue();

        });
    }

    execute(data) {

        return new Promise((resolve, reject) => {

            const task = {
                taskId: ++this.taskId,
                data,
                resolve,
                reject
            };

            this.totalTasks++;

            this.taskQueue.push(task);

            this.processQueue();

        });
    }

    processQueue() {

        for (const workerInfo of this.workers) {

            if (workerInfo.busy) continue;

            if (this.taskQueue.length === 0) break;

            const task = this.taskQueue.shift();

            workerInfo.busy = true;
            workerInfo.currentTask = task;

            workerInfo.worker.postMessage({
                taskId: task.taskId,
                ...task.data
            });

        }
    }

    async waitForAll() {

        while (this.completedTasks < this.totalTasks) {
            await new Promise(resolve =>
                setTimeout(resolve, 10)
            );

        }

    }

}
