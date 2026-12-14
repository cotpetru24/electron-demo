export const IpcChannels = {
    OpenFile: 'dialog:openFile',
    SaveFile: 'file:saveFile',
    SaveFileAs: 'dialog:saveFileAs',
    OpenWindow: 'window:open',
    SendWindowData: 'window:sendData',
    WindowDataReceived: 'window:dataReceived',
    CloseWindow: 'window:close',
    MenuAction: 'menu:action',
} as const;