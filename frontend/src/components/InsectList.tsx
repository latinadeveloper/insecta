import React from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_INSECTS, DELETE_INSECT } from '../graphql/insectQueries';

function InsectList() {
  const { data, loading, error } = useQuery(GET_INSECTS);
  const [deleteInsect] = useMutation(DELETE_INSECT);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading insects: {error.message}</p>;

  const handleDelete = (id: number) => {
    deleteInsect({ variables: { id }, refetchQueries: [{ query: GET_INSECTS }] });
  };

  return (
    <div>
      <h2>All Insects in DB</h2>
      <ul>
        {data.insects.map((insect: any) => (
          <li key={insect.id}>
            <p>Nickname: {insect.nickname || 'N/A'}</p>
            <p>Species: {insect.species.name}</p>
            <p>Location: {insect.location.description}</p>
            <button onClick={() => handleDelete(insect.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InsectList;
