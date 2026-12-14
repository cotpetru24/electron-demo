import type {IElectronAPI} from '../shared/interfaces/IElectronAPI.js';


declare global {
    interface Window {
        electronAPI?: IElectronAPI;
    }
}

export {};