function showContent(section) {
  let output = document.getElementById("output");
  let content = {
    lab1: "Звіт по лабораторній роботі №1",
    lab2: "Звіт по лабораторній роботі №2",
    lab3: "Звіт по лабораторній роботі №3",
    lab4: "Звіт по лабораторній роботі №4",
    lab5: "Звіт по лабораторній роботі №5",
    lab6: "Звіт по лабораторній роботі №6",
    lab7: "Звіт по лабораторній роботі №7",
    lab8: "Звіт по лабораторній роботі №8",
    lab9: "Звіт по лабораторній роботі №9",
    tema: `<span style=\"color:#e91e63;font-size:1.3em;font-weight:bold;\">Тема, Мета, Місце розташування сайту, звіту</span><br><br>
<b>Тема:</b> Теги та атрибути html-документа. Структурна розмітка. Git.github. Робота з репозиторіями. Опис логіки власного web-Застосунку.<br><br>
<b>Мета:</b> придбати практичні навички роботи з GitHub, репозиторіями, HTML- документом, таблицями, , зображеннями, посиланнями, списками, формами. Створити шаблон звітного HTML-документом для відображення результатів роботи всіх лабораторних робіт.<br><br>
<b>Місце розташування WEB-застосунка:</b> <a href=\"https://github.com/yurafedorovv/--42_appWEB-Fedorov-Yura-FIOT-2025.git\" style=\"color:#e91e63;\">https://github.com/yurafedorovv/--42_appWEB-Fedorov-Yura-FIOT-2025.git</a><br><br>
<b>Посилання на живу сторінку WEB-застосунка:</b> <a href=\"https://yurafedorovv.github.io/--42_appWEB-Fedorov-Yura-FIOT-2025/\" style=\"color:#e91e63;\">https://yurafedorovv.github.io/--42_appWEB-Fedorov-Yura-FIOT-2025/</a><br><br>
<b>Місце розташування звіту:</b> <a href=\"https://github.com/yurafedorovv/--42_-appRECORD--FedorovYura-FIOT-2025.git\" style=\"color:#e91e63;\">https://github.com/yurafedorovv/--42_-appRECORD--FedorovYura-FIOT-2025.git</a><br><br>
<b>Посилання на живу сторінку звіту:</b> <a href=\"\" style=\"color:#e91e63;\"></a><br><br>
<b>Місце розташування самостійної роботи 1:</b> <a href=\"https://github.com/yurafedorovv/-S-42-inden1-Fedorov-Yura-web.git\" style=\"color:#e91e63;\">https://github.com/yurafedorovv/-S-42-inden1-Fedorov-Yura-web.git</a><br><br>
<b>Посилання на живу сторінку самостійної роботи 1:</b> <a href=\"https://yurafedorovv.github.io/-S-42-inden1-Fedorov-Yura-web/\" style=\"color:#e91e63;\">https://yurafedorovv.github.io/-S-42-inden1-Fedorov-Yura-web/</a><br>`,
    opis: "Опис предметного середовища: Інтернет-магазин одягу.<br>Бізнес-логіка: Користувач переглядає, обирає та купує товари.",
    struktura: "Документ складається з розділів: шапка, меню, контент, підвал.",
    table: "HTML-код таблиці: &lt;table&gt; ... &lt;/table&gt;",
    image: "HTML-код зображення: &lt;img src='photo.jpg' alt='Фото'&gt;",
    form: "HTML-код форми: &lt;form&gt; ... &lt;/form&gt;",
    mainpage: "Це головна сторінка WEB-застосунку.",
    maincode: "HTML/CSS код головної сторінки буде наведено тут.",
    result: "Висновки: у ході роботи я навчився створювати структуру WEB-сторінки."
  };
  output.innerHTML = "<p>" + (content[section] || "Інформація відсутня") + "</p>";
}