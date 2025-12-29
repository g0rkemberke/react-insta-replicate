import React from 'react';
import Gonderi from './Gonderi';
import './Gonderiler.css';

const Gonderiler = (props) => {
  /* ADIM 1: Gonderiler component'i gonderiler array'ini ve gonderiyiBegen fonksiyonunu prop olarak alır. */
  const { gonderiler, gonderiyiBegen } = props;

  return (
    <div className="posts-container-wrapper">
      {/* ADIM 2: Her bir gönderi objesi için Gonderi component'ini çağırıyoruz. */}
      {gonderiler.map((item) => (
        <Gonderi
          key={item.id}
          gonderi={item}
          gonderiyiBegen={() => gonderiyiBegen(item.id)}
        />
      ))}
    </div>
  );
};

export default Gonderiler;
