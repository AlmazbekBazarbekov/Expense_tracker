import React from "react";

// компонент кнопки, которая принимает текст (children) и действие (onClick)
const Button = ({ children, onClick }) => {
  return (
    // когда нажимаем на кнопку, срабатывает функция, которую нам передали сверху
    <button onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
