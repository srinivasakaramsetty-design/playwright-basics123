import { readFile } from 'node:fs/promises';

type LoginConfig = { username: string; password: string; baseUrl: string };

export const readLoginConfig = async (): Promise<LoginConfig> => {
    const config = JSON.parse(await readFile('tests/config.json', 'utf8')) as LoginConfig;
    return {
        ...config,
        baseUrl: config.baseUrl.trim(),
    };
};
