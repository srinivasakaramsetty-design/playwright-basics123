import fs from 'fs';

export function log(message: string) {
    const logMessage = `${new Date().toLocaleString()} - ${message}`;

    fs.mkdirSync('logs', { recursive: true });
    fs.appendFileSync('logs/execution.log', logMessage + '\n');

    console.log(logMessage);
}