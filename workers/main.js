
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import WorkerPool from './worker-pool.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const main = async () => {

    const totalCores = os.availableParallelism();

    const pool = new WorkerPool(
        path.join(__dirname, 'worker.js'),
        totalCores
    );

    console.log('Main Process:', process.pid);
    console.log('Available CPUs:', totalCores);

    console.time('TOTAL POOL EXECUTION TIME');

    const tasks = [];

    for (let i = 0; i < 100; i++) {

        tasks.push(
            pool.execute({
                number: Math.ceil(40 + Math.random() * 10)
            })
        );

    }

    const results = await Promise.all(tasks);

    console.log('\n========== FINAL SUMMARY ==========');

    console.table(
        results.map(result => ({
            Worker: result.worker,
            ThreadID: result.threadId,
            TaskID: result.taskId,
            ExecutionTime: result.executionTime
        }))
    );

    console.log('Total completed tasks:', results.length);

    console.timeEnd('TOTAL POOL EXECUTION TIME');

};

main().catch(console.error);
