import type { FileResult } from '../models/FileResult.js';
import type { WindowData } from '../models/WindowData.js';
import type { MenuAction } from '../models/MenuActions.js';

export interface IElectronAPI {
    openFile(): Promise<FileResult | null>;

    saveFile(filePath: string, content: string): Promise<string>;

    saveFileAs(content: string): Promise<string | null>;

    openWindow(data: WindowData): Promise<void>;

    sendWindowData(data: WindowData): Promise<void>;

    onWindowDataReceived(callback: (data: WindowData) => void): () => void;

    closeWindow(): Promise<void>;

    onMenuAction(callback: (action: MenuAction) => void): () => void;
}