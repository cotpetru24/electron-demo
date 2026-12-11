import { ipcRenderer } from 'electron';
import type { IElectronAPI } from '../shared/interfaces/IElectronAPI.js';
import type { FileResult } from '../shared/models/FileResult.js';
import { IpcChannels } from '../shared/constants/IpcChannels.js';
import type { IIpcContract } from '../shared/interfaces/IIpcContract.js';

export class ElectronAPI implements IElectronAPI {

    public openFile(): Promise<FileResult | null> {
        return this.invoke(IpcChannels.OpenFile);
    }

    public saveFile(filePath: string, content: string): Promise<string> {
        return this.invoke(IpcChannels.SaveFile, filePath, content);
    }

    public saveFileAs(content: string): Promise<string | null> {
        return this.invoke(IpcChannels.SaveFileAs, content);
    }

    public openWindow(): Promise<void> {
        return this.invoke(IpcChannels.OpenWindow);
    }


    private invoke<T extends keyof IIpcContract>(channel: T, ...args: Parameters<IIpcContract[T]>
    ): ReturnType<IIpcContract[T]> {
        return ipcRenderer.invoke(
            channel, ...args
        ) as ReturnType<IIpcContract[T]>;
    }
}