import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import path from 'node:path';
import { readFile, writeFile } from 'node:fs/promises';
import type { IpcMainInvokeEvent } from 'electron';

function createWindow() {
    const window = new BrowserWindow({
        width: 1000,
        height: 700,
        // fullscreen: true,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true,
            preload: path.join(app.getAppPath(), 'dist-electron/electron/preload.cjs')
        }
    });

    window.maximize();

    // window.maximize()	Maximised standard desktop window
    // fullscreen: true	Fullscreen without the title bar and taskbar
    // window.setFullScreen(true)	Enter fullscreen programmatically
    // window.setFullScreen(false)	Exit fullscreen programmatically

    // window.webContents.openDevTools();

    window.webContents.on('preload-error', (event, preloadPath, error) => {
        console.error('Preload error:', preloadPath, error);
    });
    console.log(path.join(app.getAppPath(), 'dist-electron/electron/preload.cjs'));

    if (app.isPackaged) {
        window.loadFile(path.join(app.getAppPath(), 'dist/index.html'));
    } else {
        window.loadURL('http://localhost:5173');
    }

}

function openSecondWindow() {
    const window = new BrowserWindow({
        width: 400,
        height: 300,
        title: 'Second Window',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true,
            preload: path.join(app.getAppPath(), 'dist-electron/electron/preload.cjs')
        }
    });

    if (app.isPackaged) {
        window.loadFile(path.join(app.getAppPath(), 'dist/index.html'));
    } else {
        window.loadURL('http://localhost:5173');
    }
}

async function openFile(event: IpcMainInvokeEvent) {
    const window = BrowserWindow.fromWebContents(event.sender);
    if (!window) {
        return null;
    }
    const result = await dialog.showOpenDialog(window, {
        properties: ['openFile'],
        filters: [
            { name: 'Text files', extensions: ['txt'] },
            { name: 'Source code', extensions: ['js', 'ts', 'jsx', 'py', 'cs'] },
            { name: 'All files', extensions: ['*'] }
        ]
    });

    if (result.canceled) {
        return null;
    }

    const filePathToDisplay = result.filePaths[0];
    const contentToShow = await readFile(filePathToDisplay, 'utf-8');

    return { filePath: filePathToDisplay, content: contentToShow };
}

async function saveFile(event: IpcMainInvokeEvent, filePath: string, content: string) {
    await writeFile(filePath, content, 'utf-8');
    return filePath;
}

async function saveFileAs(event: IpcMainInvokeEvent, content: string) {
    const window = BrowserWindow.fromWebContents(event.sender);
    if (!window) {
        return null;
    }
    const result = await dialog.showSaveDialog(window, {
        defaultPath: 'Untitled.txt',
        filters: [
            { name: 'Text files', extensions: ['txt'] },
            { name: 'All files', extensions: ['*'] }
        ]
    });

    if (result.canceled || !result.filePath) {
        return null;
    }

    await writeFile(result.filePath, content, 'utf-8');
    return result.filePath;
}


app.whenReady().then(() => {
    ipcMain.handle('dialog:openFile', openFile);
    ipcMain.handle('file:saveFile', saveFile);
    ipcMain.handle('dialog:saveFileAs', saveFileAs);
    ipcMain.handle('window:open', openSecondWindow); createWindow();
});

app.on('window-all-closed', () => {
    app.quit();
});