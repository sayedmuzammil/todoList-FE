import './App.css';

import { ThemeProvider } from './context/theme-context';
import Header from './components/header/header';
import FilterTabs from './components/filter/tabs';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <ThemeProvider>
      <Header />
      <FilterTabs />
      <Toaster />
    </ThemeProvider>
  );
}
export default App;
