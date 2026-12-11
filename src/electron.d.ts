import type {IElectronAPI} from '../shared/interfaces/IElectronAPIS.js';


declare global {
    interface Window {
        electronAPI: IElectronAPI;
    }
}

export {};