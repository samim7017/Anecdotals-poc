import React from 'react';
import { ApolloProvider } from '@apollo/client';
import { client } from './services/apollo-client';
import { AnecdotalsTable } from './components/AnecdotalsTable';
import './App.css';

function App() {
  return (
    <ApolloProvider client={client}>
      <div className="app">
        <AnecdotalsTable />
      </div>
    </ApolloProvider>
  );
}

export default App;
