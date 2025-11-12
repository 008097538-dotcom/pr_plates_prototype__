import React, { useState } from 'react';
export default function App(){
  const [openId, setOpenId] = useState(null);
  const openRecipe = openId ? allRecipes.find(r => r.id === openId) : null;
  return <div>PR Plates Prototype</div>;
}