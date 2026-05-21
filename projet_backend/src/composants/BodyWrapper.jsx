import React from 'react';

const BodyWrapper = ({children}) => {
  return (
      <div className="relative bg-white-500 min-h-screen">
        <main className="min-w-screen min-h-screen">{children}</main>
      </div>
  );
};

export default BodyWrapper;
