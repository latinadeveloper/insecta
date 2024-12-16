// src/components/MainPage.tsx
import React from 'react';
import InsectList from './InsectList';
import InsectForm from './InsectForm';

function MainPage() {
  return (
    <div>
      <InsectList />
      <InsectForm />
    </div>
  );
}

export default MainPage;
