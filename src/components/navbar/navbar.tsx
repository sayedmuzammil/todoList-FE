import { Switch } from '../ui/switch';
// import { useTheme } from '@/context/theme-context';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';
import type { AppDispatch, RootState } from '@/redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { toggleDarkMode } from '@/redux/themeSlice';

const Navbar = () => {
  //   const { isDarkMode, toggleDarkMode } = useTheme();
  const dispatch = useDispatch<AppDispatch>();
  const isDarkMode = useSelector((state: RootState) => state.theme.isDarkMode);

  const handleToogle = () => {
    dispatch(toggleDarkMode());
  };

  return (
    <div className="w-full top-0 inset-0 h-14 border-2 border-b-border ">
      <div className="max-w-[1440px] flex justify-between items-center px-4 mx-auto h-full">
        <div className="text-2xl font-bold"> Todo Apps </div>
        <div className="flex flex-row gap-5 items-center">
          <Link to="/login">
            <Button> Login </Button>{' '}
          </Link>

          <div className="flex items-end gap-2">
            <Switch
              data-slot="switch"
              checked={isDarkMode}
              onCheckedChange={handleToogle}
            />
            <div>{isDarkMode ? <div> dark</div> : <div> light</div>}</div>
          </div>
        </div>{' '}
      </div>
    </div>
  );
};

export default Navbar;
