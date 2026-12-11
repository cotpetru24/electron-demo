import { app } from 'electron';

import { FileService } from './services/FileService.js';
import { WindowService } from './services/WindowService.js';
import { IpcHandler } from './handlers/IpcHandler.js';

import type { IFileService } from './interfaces/IFileService.js';
import type { IWindowService } from './interfaces/IWindowService.js';
import type { IIpcHandler } from './interfaces/IIpcHandler.js';

const fileService: IFileService = new FileService();
const windowService: IWindowService = new WindowService();

const ipcHandler: IIpcHandler = new IpcHandler(
    fileService,
    windowService
);

app.whenReady().then(() => {
    ipcHandler.register();
    windowService.createMainWindow();
});

app.on('window-all-closed', () => {
    app.quit();
});