import FilterTabs from '@/components/filter/tabs';
import Header from '@/components/header/header';
import Navbar from '@/components/navbar/navbar';
import { Toaster } from '@/components/ui/sonner';
import type { RootState } from '@/redux/store';
import { useSelector } from 'react-redux';

const Home = () => {
  const isDarkMode = useSelector((state: RootState) => state.theme.isDarkMode);

  console.log(isDarkMode);

  return (
    <div className="w-full">
      <Navbar />
      <div className="max-w-[1440px] flex flex-col mx-auto justify-center items-center mt-5 ">
        <Header />
        <FilterTabs />
        <Toaster />{' '}
      </div>
    </div>
  );
};

export default Home;
