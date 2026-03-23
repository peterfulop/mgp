import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GamePage } from './pages/GamePage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<GamePage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    );
}
