import { contextBridge } from 'electron';
import { ElectronAPI } from './ElectronAPI.js';
import type { IElectronAPI } from '../shared/interfaces/IElectronAPI.js';

const electronAPI = new ElectronAPI();

const api: IElectronAPI = {
    openFile: electronAPI.openFile.bind(electronAPI),
    saveFile: electronAPI.saveFile.bind(electronAPI),
    saveFileAs: electronAPI.saveFileAs.bind(electronAPI),
    openWindow: electronAPI.openWindow.bind(electronAPI),
    sendWindowData: electronAPI.sendWindowData.bind(electronAPI),
    onWindowDataReceived: electronAPI.onWindowDataReceived.bind(electronAPI),
    closeWindow: electronAPI.closeWindow.bind(electronAPI),
    onMenuAction: electronAPI.onMenuAction.bind(electronAPI),
};

contextBridge.exposeInMainWorld('electronAPI', api);