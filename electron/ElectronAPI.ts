import { ipcRenderer } from 'electron';
import type { IElectronAPI } from '../shared/interfaces/IElectronAPI.js';
import type { FileResult } from '../shared/models/FileResult.js';
import { IpcChannels } from '../shared/constants/IpcChannels.js';

export class ElectronAPI implements IElectronAPI {

    openFile(): Promise<FileResult | null> {
        return ipcRenderer.invoke(IpcChannels.OpenFile);
    }

    saveFile(
        filePath: string,
        content: string
    ): Promise<string> {
        return ipcRenderer.invoke(
            IpcChannels.SaveFile,
            filePath,
            content
        );
    }

    saveFileAs(content: string): Promise<string | null> {
        return ipcRenderer.invoke(
            IpcChannels.SaveFileAs,
            content
        );
    }

    openWindow(): Promise<void> {
        return ipcRenderer.invoke(IpcChannels.OpenWindow);
    }
}