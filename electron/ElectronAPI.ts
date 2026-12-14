import { ipcRenderer } from 'electron';
import type { IElectronAPI } from '../shared/interfaces/IElectronAPI.js';
import type { FileResult } from '../shared/models/FileResult.js';
import { IpcChannels } from '../shared/constants/IpcChannels.js';
import type { IIpcContract } from '../shared/interfaces/IIpcContract.js';
import type { WindowData } from '../shared/models/WindowData.js';
import type { MenuAction } from '../shared/models/MenuActions.js';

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

    public openWindow(data: WindowData): Promise<void> {
        return this.invoke(IpcChannels.OpenWindow, data);
    }

    public sendWindowData(data: WindowData): Promise<void> {
        return this.invoke(IpcChannels.SendWindowData, data);
    }

    public onWindowDataReceived(callback: (data: WindowData) => void
    ): () => void {

        const listener = (_: Electron.IpcRendererEvent, data: WindowData
        ) => {
            callback(data);
        };

        ipcRenderer.on(IpcChannels.WindowDataReceived, listener);

        return () => {
            ipcRenderer.removeListener(
                IpcChannels.WindowDataReceived,
                listener
            );
        };
    }

    public closeWindow(): Promise<void> {
        return this.invoke(IpcChannels.CloseWindow);
    }

    public onMenuAction(callback: (action: MenuAction) => void
    ): () => void {

        const listener = (_: Electron.IpcRendererEvent, action: MenuAction) => {
            callback(action);
        };

        ipcRenderer.on(IpcChannels.MenuAction, listener);

        return () => {
            ipcRenderer.removeListener(
                IpcChannels.MenuAction,
                listener
            );
        };
    }

    private invoke<T extends keyof IIpcContract>(channel: T, ...args: Parameters<IIpcContract[T]>
    ): ReturnType<IIpcContract[T]> {
        return ipcRenderer.invoke(
            channel, ...args
        ) as ReturnType<IIpcContract[T]>;
    }
}