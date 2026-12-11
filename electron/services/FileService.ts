import { readFile, writeFile } from 'node:fs/promises';
import type { IFileService } from '../interfaces/IFileService.js';

export class FileService implements IFileService {

    public async read(filePath: string): Promise<string> {
        return await readFile(filePath, 'utf-8');
    }

    public async write(
        filePath: string,
        content: string
    ): Promise<void> {
        await writeFile(filePath, content, 'utf-8');
    }
}