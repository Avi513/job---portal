import React from 'react';
import logo from './logo.svg';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';

function App() {
  return (
    <MantineProvider>
      <h1 className = "text-3xl font-bold underline">hello world</h1>
    </MantineProvider>
  );
}

export default App;