/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
        'primary-green1': '#565c48', 
        'primary-green2': '#909968',
        'primary-green3': '#6a704c',
        'primary-green4': '#32564a',
        'primary-white': '#f7f4f0',
        'primary-brown1': '#905b2b',
        'primary-brown2': '#5c250f',
        'primary-brown3': '#7F6044',
        'primary-skin1': '#fcf4e6',
        'primary-skin2': '#ede1d3',
        'primary-skin3': '#ccb89d',
        'primary-skin4': '#f0e8e1',
      },
      fontFamily: {
        ElMessiri: ['ElMessiri', 'sans-serif'],
        Montserrat: ['Montserrat', 'sans-serif'],
      },
      },
    },
    plugins: [],
  };
  