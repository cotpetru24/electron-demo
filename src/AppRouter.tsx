import { HashRouter, Routes, Route } from 'react-router';
import App from './App';
import SecondWindow from './components/SecondWindow';

export default function AppRouter() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/second" element={<SecondWindow />} />
            </Routes>
        </HashRouter>
    );
}