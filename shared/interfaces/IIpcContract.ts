import { IpcChannels } from '../constants/IpcChannels.js';
import type { IElectronAPI } from './IElectronAPI.js';

export interface IIpcContract {
    [IpcChannels.OpenFile]: IElectronAPI['openFile'];
    [IpcChannels.SaveFile]: IElectronAPI['saveFile'];
    [IpcChannels.SaveFileAs]: IElectronAPI['saveFileAs'];
    [IpcChannels.OpenWindow]: IElectronAPI['openWindow'];
    [IpcChannels.SendWindowData]: IElectronAPI['sendWindowData'];
    [IpcChannels.CloseWindow]: IElectronAPI['closeWindow'];
}