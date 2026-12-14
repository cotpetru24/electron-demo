import { app } from 'electron';

import { FileService } from './services/FileService.js';
import { WindowService } from './services/WindowService.js';
import { IpcHandler } from './handlers/IpcHandler.js';

import type { IFileService } from './interfaces/IFileService.js';
import type { IWindowService } from './interfaces/IWindowService.js';
import type { IIpcHandler } from './interfaces/IIpcHandler.js';
import { MenuService } from './services/MenuService.js';
import { TrayService } from './services/TrayService.js';

const menuService = new MenuService();
const fileService: IFileService = new FileService();
const windowService: IWindowService = new WindowService();
const ipcHandler: IIpcHandler = new IpcHandler(fileService, windowService);
const trayService = new TrayService();

app.whenReady().then(() => {
    ipcHandler.register();
    menuService.createMenu();

    const mainWindow = windowService.createMainWindow();
    trayService.createTray(mainWindow);

    const mainWindowId = mainWindow.id;

    app.on('browser-window-focus', (_, window) => {
        menuService.setFileMenuEnabled(
            window.id === mainWindowId
        );
    });

    menuService.setFileMenuEnabled(true);
});

app.on('window-all-closed', () => {
    app.quit();
});