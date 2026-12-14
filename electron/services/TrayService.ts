import { app, Tray, Menu } from 'electron';
import type { BrowserWindow } from 'electron';
import path from 'node:path';

export class TrayService {

    private tray: Tray | null = null;
    private isQuitting: boolean = false;

    public createTray(mainWindow: BrowserWindow): void {

        const iconPath = path.join(app.getAppPath(), 'assets/tray.ico');

        this.tray = new Tray(iconPath);

        this.tray.setToolTip('Electron Demo');

        this.tray.on('click', () => {

            if (mainWindow.isDestroyed()) {
                return;
            }

            if (mainWindow.isMinimized()) {
                mainWindow.restore();
            }

            mainWindow.show();
            mainWindow.focus();
        });

        app.on('before-quit', () => {
            this.isQuitting = true;
        });

        mainWindow.on('close', (event) => {
            if (!this.isQuitting) {
                event.preventDefault();
                mainWindow.hide();
            }
        });
        mainWindow.on('minimize', () => {
            mainWindow.hide();
        });

        const contextMenu = Menu.buildFromTemplate([
            {
                label: 'Show Application',
                click: () => {
                    if (mainWindow.isDestroyed()) {
                        return;
                    }

                    if (mainWindow.isMinimized()) {
                        mainWindow.restore();
                    }

                    mainWindow.show();
                    mainWindow.focus();
                }
            },
            {
                type: 'separator'
            },
            {
                label: 'Exit',
                click: () => app.quit()
            }
        ]);

        this.tray.setContextMenu(contextMenu);
    }
}