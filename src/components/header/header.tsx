import React, { useState } from 'react';
import { Switch } from '../ui/switch';
import { useTheme } from '../../context/theme-context';

const Header: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  //   const ThemeContext = createContext(null);
  return (
    <div>
      <>
        <div className="flex justify-between items-center">
          <div className="flex flex-col items-start">
            <h1 className="text-gray-600 dark:text-white text-xl md:text-3xl font-bold ">
              What’s on Your Plan Today?
            </h1>
            <h2 className="text-gray-600  text-md  ">
              Your productivity starts now.
            </h2>
          </div>
          <div className="flex items-end gap-2">
            <Switch
              data-slot="switch"
              checked={isDarkMode}
              onCheckedChange={toggleDarkMode}
            />
            <div>{isDarkMode ? <div> dark</div> : <div> light</div>}</div>
          </div>
        </div>
      </>
      <div></div>
    </div>
  );
};

export default Header;
