import { Menu, dialog, BrowserWindow } from 'electron';
import type { MenuItemConstructorOptions } from 'electron';
import { MenuAction } from '../../shared/models/MenuActions.js';
import { IpcChannels } from '../../shared/constants/IpcChannels.js';

export class MenuService {

    public createMenu(): void {

        const template: MenuItemConstructorOptions[] = [
            {
                label: 'File',
                submenu: [
                    {
                        label: 'New',
                        id: 'file-new',
                        accelerator: 'CmdOrCtrl+N',
                        click: (_, window) => this.sendAction(window, MenuAction.New)
                    },
                    {
                        label: 'Open',
                        id: 'file-open',
                        accelerator: 'CmdOrCtrl+O',
                        click: (_, window) => this.sendAction(window, MenuAction.Open)
                    },
                    {
                        label: 'Save',
                        id: 'file-save',
                        accelerator: 'CmdOrCtrl+S',
                        click: (_, window) => this.sendAction(window, MenuAction.Save)
                    },
                    {
                        label: 'Save As',
                        id: 'file-save-as',
                        accelerator: 'CmdOrCtrl+Shift+S',
                        click: (_, window) => this.sendAction(window, MenuAction.SaveAs)
                    },
                    {
                        type: 'separator'
                    },
                    {
                        role: 'quit',
                        label: 'Exit'
                    }
                ]
            },
            {
                role: 'editMenu'
            },
            {
                role: 'viewMenu'
            },
            {
                role: 'windowMenu'
            },
            {
                label: 'Help',
                submenu: [
                    {
                        label: 'About',
                        click: () => {
                            dialog.showMessageBox({
                                type: 'info',
                                title: 'About',
                                message: 'Electron Demo',
                                detail: 'Version 1.0.0'
                            });
                        }
                    }
                ]
            }
        ];

        const menu = Menu.buildFromTemplate(template);

        Menu.setApplicationMenu(menu);
    }

    private sendAction(window: Electron.BaseWindow | undefined, action: MenuAction
    ): void {

        if (window instanceof BrowserWindow && !window.isDestroyed()) {
            window.webContents.send(IpcChannels.MenuAction, action);
        }
    }


    public setFileMenuEnabled(enabled: boolean): void {
        const menu = Menu.getApplicationMenu();

        const ids = [
            'file-new',
            'file-open',
            'file-save',
            'file-save-as'
        ];

        ids.forEach(id => {
            const item = menu?.getMenuItemById(id);

            if (item) {
                item.enabled = enabled;
            }
        });
    }
}