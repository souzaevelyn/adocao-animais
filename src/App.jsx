import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import AdoptionPage from './pages/AdoptionPage/AdoptionPage';
import AnimalDetailsPage from './pages/AnimalDetailsPage/AnimalDetailsPage';
import AnimalsPage from './pages/AnimalsPage/AnimalsPage';
import HomePage from './pages/HomePage/HomePage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import RegisterAnimalPage from './pages/RegisterAnimalPage/RegisterAnimalPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="animais" element={<AnimalsPage />} />
        <Route path="animais/:id" element={<AnimalDetailsPage />} />
        <Route path="cadastro" element={<RegisterAnimalPage />} />
        <Route path="adocao" element={<AdoptionPage />} />
        <Route path="adocao/:id" element={<AdoptionPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
