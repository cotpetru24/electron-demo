import { app, BrowserWindow } from 'electron';
import type { BrowserWindowConstructorOptions } from 'electron';
import path from 'node:path';
import type { IWindowService } from '../interfaces/IWindowService.js';

export class WindowService implements IWindowService {

    public createMainWindow(): BrowserWindow {
        const window = this.createWindow({
            width: 1000,
            height: 700
        }, '/');

        window.maximize();

        return window;
    }

    public openSecondWindow(): BrowserWindow {
        return this.createWindow({
            width: 600,
            height: 400,
            title: 'Second Window'
        }, '/second');
    }

    private createWindow(
        options: BrowserWindowConstructorOptions, route: string
    ): BrowserWindow {

        const window = new BrowserWindow({
            ...options,
            webPreferences: {
                nodeIntegration: false,
                contextIsolation: true,
                sandbox: true,
                preload: path.join(
                    app.getAppPath(),
                    'dist-electron/electron/preload.cjs'
                )
            }
        });

        window.webContents.on(
            'preload-error',
            (_, preloadPath, error) => {
                console.error('Preload error:', preloadPath, error);
            }
        );

        if (app.isPackaged) {
            window.loadFile(
                path.join(app.getAppPath(), 'dist/index.html')
            );
        } else {
            window.loadURL(`http://localhost:5173#${route}`);
        }

        return window;
    }
}