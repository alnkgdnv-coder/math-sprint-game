
import React from 'react';

const HeartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-1.344-.688 11.855 11.855 0 01-1.805-1.18V14.25a3 3 0 00-3-3h-1.5a3 3 0 00-3 3v4.5A2.25 2.25 0 004.5 21h15a2.25 2.25 0 002.25-2.25v-4.5a3 3 0 00-3-3h-1.5a3 3 0 00-3 3v.75m-13.5-9a3 3 0 013-3h1.5a3 3 0 013 3v.75m0 0a3 3 0 003 3h1.5a3 3 0 003-3v-.75a3 3 0 00-3-3h-1.5a3 3 0 00-3 3v.75" />
  </svg>
);

export default HeartIcon;
