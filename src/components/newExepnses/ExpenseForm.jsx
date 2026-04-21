import React, { useState } from "react";
import styles from "./ExpenseForm.module.css";
import Button from "../ui/Button";

//импортируем реакт хук стили и кнопку

const ExpenseForm = ({ onGet }) => {
  // создаем один общий объект состояния для всех трех инпутов
  const [userInputs, setUserInputs] = useState({
    title: "",
    price: "",
    date: "",
  });

  // общая функция, которая следит за тем, что мы печатаем в инпутах
  const InputChangeHandler = (e) => {
    // проверяем имя инпута, чтобы понять, какое поле в объекте обновлять
    if (e.target.name === "title") {
      setUserInputs({
        ...userInputs, // копируем старые данные, чтобы не удалить цену и дату
        title: e.target.value, // перезаписываем только название
      });
    } else if (e.target.name === "price") {
      setUserInputs({
        ...userInputs,
        price: e.target.value,
      });
    } else if (e.target.name === "date") {
      setUserInputs({
        ...userInputs,
        date: e.target.value,
      });
    }
  };

  // функция, которая срабатывает при нажатии на кнопку в форме
  const submitHandler = (e) => {
    e.preventDefault(); // отменяем перезагрузку страницы

    // вызываем функцию, которую получили от родителя, и отдаем ей данные
    onGet({
      title: userInputs.title,
      price: userInputs.price,
      date: new Date(userInputs.date), // превращаем строку с датой в настоящий объект даты
    });
  };

  return (
    // вешаем обработчик отправки на всю форму
    <form onSubmit={submitHandler}>
      <div className={styles["new-expense__controls"]}>
        <div className={styles["new-expense__control"]}>
          <label>Title</label>
          {/* name помогает функции InputChangeHandler понять, какой это инпут */}
          <input name="title" type="text" onChange={InputChangeHandler} />
        </div>
        <div className={styles["new-expense__control"]}>
          <label>Price</label>
          <input name="price" type="number" onChange={InputChangeHandler} />
        </div>
        <div className={styles["new-expense__control"]}>
          <label>Date</label>
          <input name="date" type="date" onChange={InputChangeHandler} />
        </div>
        <div className={styles["new-expense__actions"]}>
          {/* наша кнопка просто отправляет форму */}
          <Button>Add Expense</Button>
        </div>
      </div>
    </form>
  );
};

export default ExpenseForm;
