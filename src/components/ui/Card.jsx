import React from "react";
import styles from "./Card.module.css";
//импортируем стили для карточки

const Card = ({ children, className }) => {
  return (
    // соединям className и card чтобы карточка объединиоа свой стиль и места гед ее вызвали
    <div className={`${className} ${styles.card}`}>
      {/* выводим всё, что мы положили внутрь тега Card */}
      {children}
    </div>
  );
};

export default Card;
