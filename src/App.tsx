import './App.css';

import { ThemeProvider } from './context/theme-context';

import Home from './pages/home';

function App() {
  return (
    <ThemeProvider>
      <Home />
    </ThemeProvider>
  );
}
export default App;
