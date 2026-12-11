import { contextBridge, ipcRenderer } from 'electron';

console.log('Preload started');

contextBridge.exposeInMainWorld('electronAPI', {
    openFile: () => ipcRenderer.invoke('dialog:openFile'),
    openWindow: () => ipcRenderer.invoke('window:open'),
    saveFile: (filePath: string, content: string) => ipcRenderer.invoke('file:saveFile', filePath, content),
    saveFileAs: (content: string) => ipcRenderer.invoke('dialog:saveFileAs', content)
});

console.log('API exposed successfully');