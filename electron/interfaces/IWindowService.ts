import type { BrowserWindow } from 'electron';
import type { WindowData } from '../../shared/models/WindowData.js';

export interface IWindowService {
    createMainWindow(): BrowserWindow;
    openSecondWindow(data: WindowData, parent: BrowserWindow): BrowserWindow;
    sendWindowData(data: WindowData): void;
    closeWindow(window: BrowserWindow): void;
}