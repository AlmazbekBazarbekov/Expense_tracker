// импортируем реакт
import React from "react";
// импортируем библиотеку для связи реакта с обычным браузерным деревом (dom)
import ReactDOM from "react-dom/client";
// подключаем общие стили для всего проекта
import "./index.css";
// импортруем APp
import App from "./App";

// находим в index.html пустой блок с id root и делаем его главным в реакте
const root = ReactDOM.createRoot(document.getElementById("root"));

// запускаем процесс рендеринга приложения
root.render(
  // включаем строгий режим чтобы находить старый код или ошибки во время разработки
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
