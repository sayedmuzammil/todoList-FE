import React from 'react';

const Header: React.FC = () => {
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
        </div>
      </>
      <div></div>
    </div>
  );
};

export default Header;
