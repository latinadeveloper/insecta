import { gql } from '@apollo/client';

// Query to get all insects
export const GET_INSECTS = gql`
  query {
    insects {
      id
      nickname
      collected_at
      species {
        name
      }
      location {
        description
        latitude
        longitude
      }
    }
  }
`;

// Mutation to add a new insect
export const ADD_INSECT = gql`
  mutation AddInsect($species_id: Int!, $collection_id: Int!, $location_id: Int!, $collected_at: DateTime!, $nickname: String) {
    createInsect(
      species_id: $species_id,
      collection_id: $collection_id,
      location_id: $location_id,
      collected_at: $collected_at,
      nickname: $nickname
    ) {
      id
      nickname
      collected_at
    }
  }
`;

// Mutation to update an insect's nickname or collection date
export const UPDATE_INSECT = gql`
  mutation UpdateInsect($id: Int!, $collected_at: DateTime, $nickname: String) {
    updateInsect(id: $id, collected_at: $collected_at, nickname: $nickname) {
      id
      nickname
      collected_at
    }
  }
`;

// Mutation to delete an insect
export const DELETE_INSECT = gql`
  mutation DeleteInsect($id: Int!) {
    deleteInsect(id: $id) {
      id
    }
  }
`;
