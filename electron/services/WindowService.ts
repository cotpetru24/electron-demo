import { app, BrowserWindow } from 'electron';
import type { BrowserWindowConstructorOptions } from 'electron';
import path from 'node:path';
import type { IWindowService } from '../interfaces/IWindowService.js';
import type { WindowData } from '../../shared/models/WindowData.js';
import { IpcChannels } from '../../shared/constants/IpcChannels.js';

export class WindowService implements IWindowService {

    private secondWindow: BrowserWindow | null = null;

    public createMainWindow(): BrowserWindow {
        const window = this.createWindow({
            width: 1000,
            height: 700
        }, '/');

        window.maximize();

        return window;
    }

    public openSecondWindow(data: WindowData, parent: BrowserWindow): BrowserWindow {

        if (this.secondWindow && !this.secondWindow.isDestroyed()) {

            if (this.secondWindow.isMinimized()) {
                this.secondWindow.restore();
            }

            this.secondWindow.focus();

            return this.secondWindow;
        }

        const route = `/second?data=${encodeURIComponent(JSON.stringify(data))}`;

        const window = this.createWindow({
            width: 600,
            height: 400,
            title: 'Second Window',
            parent: data.isModal ? parent : undefined,
            modal: data.isModal ?? false
        }, route);

        this.secondWindow = window;

        window.on('closed', () => {
            if (this.secondWindow === window) {
                this.secondWindow = null;
            }
        });

        return window;
    }

    public sendWindowData(data: WindowData): void {
        if (!this.secondWindow || this.secondWindow.isDestroyed()) {
            throw new Error('Second window is not open');
        }

        this.secondWindow.webContents.send(IpcChannels.WindowDataReceived, data);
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

    public closeWindow(window: BrowserWindow): void {
        if (!window.isDestroyed()) {
            window.close();
        }
    }
}