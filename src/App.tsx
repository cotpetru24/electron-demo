import { useState } from 'react';
import { Button, Group } from '@mantine/core';
import Editor from '@monaco-editor/react';

import {
    IconFilePlus,
    IconFolderOpen,
    IconDeviceFloppy,
    IconFilePencil
} from '@tabler/icons-react';

function App() {
    const [filePath, setFilePath] = useState<string>('');
    const [fileContent, setFileContent] = useState<string>('');

    async function handleOpenFile() {
        const result = await window.electronAPI.openFile();

        if (result) {
            setFilePath(result.filePath);
            setFileContent(result.content);
        }
    }

    async function handleNewFile() {
        setFilePath('');
        setFileContent('');
    }

    async function handleSaveFile() {
        if (!filePath) {
            await handleSaveFileAs();
            return;
        }

        await window.electronAPI.saveFile(filePath, fileContent);
    }

    async function handleSaveFileAs() {
        const path = await window.electronAPI.saveFileAs(fileContent);

        if (path) {
            setFilePath(path);
        }
    }

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100vh'
        }}>
            <h1>Electron Demo</h1>

            <Group gap="xs">
                <Button
                    leftSection={<IconFilePlus size={18} />}
                    onClick={handleNewFile}>
                    New
                </Button>

                <Button
                    leftSection={<IconFolderOpen size={18} />}
                    onClick={handleOpenFile}>
                    Open File
                </Button>

                <Button
                    leftSection={<IconDeviceFloppy size={18} />}
                    onClick={handleSaveFile}>
                    Save
                </Button>

                <Button
                    leftSection={<IconFilePencil size={18} />}
                    onClick={handleSaveFileAs}>
                    Save As
                </Button>
                <Button

                    onClick={() => window.electronAPI.openWindow()}>
                    Open Window
                </Button>
            </Group>
            <p>{filePath}</p>
            <div style={{ flex: 1, minHeight: 0 }}>
                <Editor
                    height="100%"
                    language={getLanguage(filePath)}
                    theme="vs-dark"
                    value={fileContent}
                    onChange={value => setFileContent(value ?? '')}
                    options={{
                        automaticLayout: true,
                        fontSize: 14
                    }}
                />
            </div>
        </div>
    );
}


function getLanguage(filePath: string): string {
    const extension = filePath.split('.').pop()?.toLowerCase();

    switch (extension) {
        case 'js':
        case 'jsx':
            return 'javascript';
        case 'ts':
        case 'tsx':
            return 'typescript';
        case 'cs':
            return 'csharp';
        case 'py':
            return 'python';
        case 'html':
            return 'html';
        case 'css':
            return 'css';
        case 'json':
            return 'json';
        case 'xml':
            return 'xml';
        case 'sql':
            return 'sql';
        case 'md':
            return 'markdown';
        default:
            return 'plaintext';
    }
}

export default App;