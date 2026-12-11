import * as monaco from 'monaco-editor';
import { loader } from '@monaco-editor/react';

import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import JsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker';
import TsWorker from 'monaco-editor/esm/vs/language/typescript/ts.worker?worker';
import CssWorker from 'monaco-editor/esm/vs/language/css/css.worker?worker';
import HtmlWorker from 'monaco-editor/esm/vs/language/html/html.worker?worker';

self.MonacoEnvironment = {
    getWorker(_, label) {
        switch (label) {
            case 'json':
                return new JsonWorker();
            case 'typescript':
            case 'javascript':
                return new TsWorker();
            case 'css':
            case 'scss':
            case 'less':
                return new CssWorker();
            case 'html':
                return new HtmlWorker();
            default:
                return new EditorWorker();
        }
    }
};

loader.config({ monaco });