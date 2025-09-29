import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import { PengenalanJSX } from './course/PengenalanJSX';
import SingleRootElement from './course/SingleRootElement';
import DisplayData from './course/DisplayData';
import FunctionalComponent from './course/FunctionalComponent';
import PropsComponent from './course/PropsComponent';
import FruitCard from './course/FruitCard';   // <--- import

function App() {
  return (
    <>
      <FunctionalComponent />

      {/* Buah */}
      <div className="d-flex flex-wrap">
        <FruitCard 
          name="Anggur" 
          description="Anggur adalah buah kecil yang manis dan sering digunakan untuk membuat anggur." 
          image="https://upload.wikimedia.org/wikipedia/commons/b/bb/Table_grapes_on_white.jpg" 
        />
        <FruitCard 
          name="Duku" 
          description="Duku adalah buah tropis yang memiliki rasa manis dan sedikit asam." 
          image="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Lansiumdomesticumfruit.jpg/1024px-Lansiumdomesticumfruit.jpg" 
        />
        <FruitCard 
          name="Kelapa" 
          description="Kelapa adalah buah yang kaya akan air dan serat." 
          image="https://res.cloudinary.com/dk0z4ums3/image/upload/v1682752500/attached_image/8-manfaat-buah-kelapa-untuk-kesehatan-yang-jarang-diketahui.jpg" 
        />
        <FruitCard 
          name="Rambutan" 
          description="Rambutan adalah buah tropis yang memiliki rasa manis dan sedikit asam."
          image="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Rambutan_Fruit.jpg/500px-Rambutan_Fruit.jpg"
        />
        <FruitCard 
          name="Strawberry" 
          description="Strawberry kaya akan antioksidan dan vitamin."
          image="https://upload.wikimedia.org/wikipedia/commons/2/29/PerfectStrawberry.jpg"
          
        />
      </div>
    </>
  );
}

export default App;
