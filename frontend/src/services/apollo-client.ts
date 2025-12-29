import { ApolloClient, InMemoryCache, gql } from '@apollo/client';

export const client = new ApolloClient({
  uri: import.meta.env.VITE_GRAPHQL_URL || 'http://localhost:3000/graphql',
  cache: new InMemoryCache(),
});

export const GET_ANECDOTALS = gql`
  query GetAnecdotals($filter: FilterAnecdotalInput, $limit: Int, $offset: Int) {
    anecdotals(filter: $filter, limit: $limit, offset: $offset) {
      id
      studentName
      teacherName
      behaviorType
      description
      status
      grade
      subject
      location
      createdAt
      updatedAt
    }
  }
`;

export const GET_ANECDOTAL = gql`
  query GetAnecdotal($id: Int!) {
    anecdotal(id: $id) {
      id
      studentName
      teacherName
      behaviorType
      description
      status
      grade
      subject
      location
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_ANECDOTAL = gql`
  mutation UpdateAnecdotal($id: Int!, $updateAnecdotalInput: UpdateAnecdotalInput!) {
    updateAnecdotal(id: $id, updateAnecdotalInput: $updateAnecdotalInput) {
      id
      studentName
      teacherName
      behaviorType
      description
      status
      grade
      subject
      location
      createdAt
      updatedAt
    }
  }
`;

export const CREATE_ANECDOTAL = gql`
  mutation CreateAnecdotal($createAnecdotalInput: CreateAnecdotalInput!) {
    createAnecdotal(createAnecdotalInput: $createAnecdotalInput) {
      id
      studentName
      teacherName
      behaviorType
      description
      status
      grade
      subject
      location
      createdAt
      updatedAt
    }
  }
`;
