
import { lazy, Suspense } from 'react';
import {
  Routes,
  Route,
  NavLink,
  Navigate,
} from 'react-router-dom';
import BuilderPage from './BuilderPage';

const Submission = lazy(() => import("./pages/Submisison"));
const Search = lazy(() => import("./pages/Search"));

function App() {
  return (
    <>
      <nav style={{ display: 'flex', gap: 12, padding: 12 }}>
        <NavLink to="/" end>Submission</NavLink>
        <NavLink to="/search">Search</NavLink>
        <NavLink to="/test">test</NavLink>
      </nav>
      <Suspense fallback={<div>Loading…</div>}>
        <Routes>
          <Route path="/" element={<Submission />} />
          <Route path="/search" element={<Search />} />
          <Route path="/test" element={<BuilderPage model="page" />} />
          <Route path="*" element={<div>Not found</div>} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App
