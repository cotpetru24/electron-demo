import type { BrowserWindow } from 'electron';

export interface IWindowService {
    createMainWindow(): BrowserWindow;
    openSecondWindow(): BrowserWindow;
}