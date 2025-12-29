import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComment, faHeart } from '@fortawesome/free-regular-svg-icons';

const BegenBolumu = (props) => {
  const { gonderiyiBegen, begeniSayisi } = props;
  const [begenildiMi, setBenildiMi] = useState(false);

  const begeniHandler = () => {
    if (begenildiMi === false) {
      setBenildiMi(true);
      gonderiyiBegen(); // Ana state'deki beğeni sayısını artırır
    }
  };

  return (
    <div>
      <div className="like-section" key="likes-icons-container">
        <div
          onClick={begeniHandler}
          data-testid="like-button"
          className="like-section-wrapper"
        >
          <FontAwesomeIcon icon={faHeart} color={begenildiMi ? 'red' : ''} />
        </div>
        <div className="like-section-wrapper">
          <FontAwesomeIcon icon={faComment} />
        </div>
      </div>
      {/* ÇÖZÜM: Statik 400 yerine gelen begeniSayisi proplanıyor */}
      <p className="like-number">{begeniSayisi} likes</p>
    </div>
  );
};

export default BegenBolumu;
