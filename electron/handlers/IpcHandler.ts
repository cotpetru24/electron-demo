import { app, ipcMain, dialog, BrowserWindow } from 'electron';
import type { IpcMainInvokeEvent } from 'electron';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import type { IIpcHandler } from '../interfaces/IIpcHandler.js';
import type { IFileService } from '../interfaces/IFileService.js';
import type { IWindowService } from '../interfaces/IWindowService.js';

import type { FileResult } from '../../shared/models/FileResult.js';
import type { IIpcContract } from '../../shared/interfaces/IIpcContract.js';

import { IpcChannels } from '../../shared/constants/IpcChannels.js';

export class IpcHandler implements IIpcHandler {

    private readonly allowedFiles = new Map<number, Set<string>>();

    constructor(
        private readonly fileService: IFileService,
        private readonly windowService: IWindowService
    ) { }

    public register(): void {
        this.handle(
            IpcChannels.OpenFile,
            this.openFile.bind(this)
        );

        this.handle(
            IpcChannels.SaveFile,
            this.saveFile.bind(this)
        );

        this.handle(
            IpcChannels.SaveFileAs,
            this.saveFileAs.bind(this)
        );

        this.handle(
            IpcChannels.OpenWindow,
            async (event, data) => {
                if (typeof data !== 'object' || data === null || typeof data.message !== 'string' ||
                    (
                        data.isModal !== undefined && typeof data.isModal !== 'boolean'
                    )
                ) {
                    throw new Error('Invalid window data');
                }

                const parent = BrowserWindow.fromWebContents(event.sender);

                if (!parent) {
                    throw new Error('Parent window not found');
                }

                this.windowService.openSecondWindow(data, parent);
            }
        );

        this.handle(
            IpcChannels.SendWindowData,
            async (_, data) => {
                if (
                    typeof data !== 'object' || data === null || typeof data.message !== 'string') {
                    throw new Error('Invalid window data');
                }

                this.windowService.sendWindowData(data);
            }
        );

        this.handle(
            IpcChannels.CloseWindow,
            async (event) => {
                const window = BrowserWindow.fromWebContents(event.sender);

                if (!window) {
                    throw new Error('Window not found');
                }

                this.windowService.closeWindow(window);
            }
        );
    }

    private handle<T extends keyof IIpcContract>(
        channel: T,
        handler: (
            event: IpcMainInvokeEvent,
            ...args: Parameters<IIpcContract[T]>
        ) => ReturnType<IIpcContract[T]>
    ): void {
        ipcMain.handle(
            channel,
            (event, ...args) => {
                this.validateSender(event);

                return handler(
                    event,
                    ...args as Parameters<IIpcContract[T]>
                );
            }
        );
    }

    private async openFile(
        event: IpcMainInvokeEvent
    ): Promise<FileResult | null> {

        const window = BrowserWindow.fromWebContents(event.sender);

        if (!window) {
            return null;
        }

        const result = await dialog.showOpenDialog(window, {
            properties: ['openFile'],
            filters: [
                {
                    name: 'Text files',
                    extensions: ['txt']
                },
                {
                    name: 'Source code',
                    extensions: ['js', 'ts', 'jsx', 'tsx', 'py', 'cs']
                },
                {
                    name: 'All files',
                    extensions: ['*']
                }
            ]
        });

        if (result.canceled || result.filePaths.length === 0) {
            return null;
        }

        const filePath = result.filePaths[0];
        const content = await this.fileService.read(filePath);

        this.allowFile(event, filePath);

        return { filePath, content };
    }

    private async saveFile(
        event: IpcMainInvokeEvent,
        filePath: string,
        content: string
    ): Promise<string> {

        if (
            typeof filePath !== 'string' ||
            filePath.trim().length === 0
        ) {
            throw new Error('Invalid file path');
        }

        this.validateContent(content);
        this.validateFile(event, filePath);

        await this.fileService.write(filePath, content);

        return filePath;
    }

    private async saveFileAs(
        event: IpcMainInvokeEvent,
        content: string
    ): Promise<string | null> {

        this.validateContent(content);

        const window = BrowserWindow.fromWebContents(event.sender);

        if (!window) {
            return null;
        }

        const result = await dialog.showSaveDialog(window, {
            defaultPath: 'Untitled.txt',
            filters: [
                {
                    name: 'Text files',
                    extensions: ['txt']
                },
                {
                    name: 'All files',
                    extensions: ['*']
                }
            ]
        });

        if (result.canceled || !result.filePath) {
            return null;
        }

        await this.fileService.write(result.filePath, content);

        this.allowFile(event, result.filePath);

        return result.filePath;
    }

    private validateSender(event: IpcMainInvokeEvent): void {
        const frame = event.senderFrame;

        if (!frame || frame !== event.sender.mainFrame) {
            throw new Error('Unauthorised IPC sender');
        }

        const expectedUrl = app.isPackaged
            ? pathToFileURL(
                path.join(app.getAppPath(), 'dist/index.html')
            ).href
            : 'http://localhost:5173/';

        const actualUrl = new URL(frame.url);

        actualUrl.hash = '';

        if (actualUrl.href !== expectedUrl) {
            throw new Error(
                `Unauthorised IPC origin. Actual: ${actualUrl.href}, Expected: ${expectedUrl}`
            );
        }
    }

    private validateContent(content: unknown): void {
        if (typeof content !== 'string') {
            throw new Error('Invalid file content');
        }
    }

    private allowFile(
        event: IpcMainInvokeEvent,
        filePath: string
    ): void {

        if (event.sender.isDestroyed()) {
            return;
        }

        const id = event.sender.id;

        let files = this.allowedFiles.get(id);

        if (!files) {
            files = new Set<string>();

            this.allowedFiles.set(id, files);

            event.sender.once('destroyed', () => {
                this.allowedFiles.delete(id);
            });
        }

        files.add(filePath);
    }

    private validateFile(
        event: IpcMainInvokeEvent,
        filePath: string
    ): void {

        if (!this.allowedFiles.get(event.sender.id)?.has(filePath)) {
            throw new Error('File access denied');
        }
    }
}