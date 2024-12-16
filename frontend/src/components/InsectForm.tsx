import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_INSECT, GET_INSECTS } from '../graphql/insectQueries';

function InsectForm() {
  const [species_id, setSpeciesId] = useState(1);
  const [collection_id, setCollectionId] = useState(1);
  const [location_id, setLocationId] = useState(1);
  const [collected_at, setCollectedAt] = useState('');
  const [nickname, setNickname] = useState('');

  const [addInsect] = useMutation(ADD_INSECT, {
    refetchQueries: [{ query: GET_INSECTS }],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addInsect({ variables: { species_id, collection_id, location_id, collected_at, nickname } });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add New Insect</h3>
      <label>Species ID:</label>
      <input type="number" value={species_id} onChange={(e) => setSpeciesId(parseInt(e.target.value))} />
      <label>Collection ID:</label>
      <input type="number" value={collection_id} onChange={(e) => setCollectionId(parseInt(e.target.value))} />
      <label>Location ID:</label>
      <input type="number" value={location_id} onChange={(e) => setLocationId(parseInt(e.target.value))} />
      <label>Collected At:</label>
      <input type="datetime-local" value={collected_at} onChange={(e) => setCollectedAt(e.target.value)} />
      <label>Nickname:</label>
      <input type="text" value={nickname} onChange={(e) => setNickname(e.target.value)} />
      <button type="submit">Add Insect</button>
    </form>
  );
}

export default InsectForm;
