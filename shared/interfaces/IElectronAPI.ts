import type { FileResult } from '../models/FileResult.js';

export interface IElectronAPI {
    openFile(): Promise<FileResult | null>;

    saveFile(filePath: string, content: string): Promise<string>;

    saveFileAs(content: string): Promise<string | null>;

    openWindow(): Promise<void>;
}