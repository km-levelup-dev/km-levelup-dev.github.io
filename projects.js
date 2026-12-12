const projects = [
  {id:'first', name:'Мой первый сайт', tech:'HTML · CSS · JavaScript',
   intro:'Личная страница с разделами о себе и интересах. Её можно открыть на телефоне и переключить на тёмную тему.',
   story:'Научился менять стили и проверять вёрстку на узком экране. Выбрал синий цвет и заменил фото инициалами КМ. В публичной копии убрал личные данные.',
   url:'first.html', action:'Первая версия'},
  {id:'snake', name:'Змейка', tech:'JavaScript · Canvas · localStorage',
   intro:'Нужно собрать 30 очков и не врезаться в себя. Золотое яблоко даёт сразу три очка, но быстро исчезает.',
   story:'Разобрался, как менять скорость игры и обрабатывать клавиши. Добавил ускорение каждые пять очков, золотые яблоки и отдельные рекорды для трёх уровней сложности. Для игры нужна клавиатура.',
   url:'snake.html', action:'Играть'},
  {id:'habits', name:'Малые шаги', tech:'JavaScript · JSON · localStorage',
   intro:'За каждую выполненную привычку начисляется опыт. Список и прогресс сохраняются в браузере.',
   story:'Научился сохранять список в JSON и восстанавливать его после перезагрузки. Изменил название и цвет, добавил фильтр выполненных привычек. Фильтр скрывает остальные записи, сохраняя их в списке.',
   url:'habits.html', action:'Открыть трекер'},
  {id:'bot', name:'Малые шаги в Telegram', tech:'Telegram Bot API · Apps Script · Google Sheets',
   intro:'Привычки можно отмечать и на сайте, и в чате. У бота и веб-страницы общая таблица с отметками.',
   story:'Создал бота в BotFather и проверил синхронизацию на привычке «Английский». Научился связывать команды с записями в таблице. В архиве лежат код и инструкция для запуска со своими ключами.',
   url:'telegram.zip', action:'Код бота ↓'},
  {id:'movies', name:'MovieMatch', tech:'Python · Streamlit · REST API · JSON',
   intro:'MovieMatch подбирает до трёх фильмов из TMDB по настроению, компании и рейтингу. Можно указать, сколько времени есть на просмотр.',
   story:'Разобрался, как получать карточки из JSON. В подбор добавил фильтр по времени и сортировку. На видео показан запрос к TMDB. В приложении также есть каталог Studio Ghibli без ключа.',
   url:'https://github.com/km-levelup-dev/05-moviematch', action:'Код на GitHub ↗'}
];

const $ = selector => document.querySelector(selector);
const root = document.documentElement;
root.dataset.theme = localStorage.getItem('theme') || 'light';
$('#themeBtn').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('theme', root.dataset.theme);
};

function showDetails(p) {
  $('#detail article').innerHTML = '<h3>'+p.name+'</h3>' +
    (p.id === 'movies' ? '<video controls playsinline poster="movies.png" src="demo.mp4"></video>' : '<img src="'+p.id+'.png" alt="'+p.name+'">') +
    '<p>'+p.story+'</p><a class="btn" href="'+p.url+'">'+p.action+'</a>';
  $('#detail').showModal();
}
$('#detail').onclose = () => $('#detail article').replaceChildren();
document.querySelectorAll('.close').forEach(button => button.onclick = () => button.closest('dialog').close());

function render(filter) {
  $('#grid').replaceChildren();
  document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed', b.textContent === filter));
  for (const p of projects) {
    if (filter !== 'Все' && !p.tech.includes(filter)) continue;
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = '<img alt="'+p.name+'" src="'+p.id+'.png"><div><span class="tag">'+p.tech+
      '</span><h3>'+p.name+'</h3><p>'+p.intro+'</p><div class="actions"><button>Подробнее</button><a class="btn" href="'+p.url+'">'+p.action+'</a></div></div>';
    card.querySelector('button').onclick = () => showDetails(p);
    $('#grid').append(card);
  }
}
for (const name of ['Все','JavaScript','API','Python','Canvas']) {
  const button = document.createElement('button');
  button.textContent = name;
  button.onclick = () => render(name);
  $('#filters').append(button);
}
render('Все');

const commands = {
  help:'Команды: about, skills, projects, open 1–5, clear, exit',
  about:$('#about p').textContent,
  skills:$('#about p:last-child').textContent,
  projects:projects.map((p,i)=>(i+1)+' · '+p.name).join('\n')
};
const out = $('#terminal pre');
out.textContent = commands.help;
$('#console').onclick = () => $('#terminal').showModal();
$('#terminal form').onsubmit = event => {
  event.preventDefault();
  const field = $('#terminal input');
  const cmd = field.value.trim().toLowerCase();
  field.value = '';
  if (cmd === 'exit') return $('#terminal').close();
  if (cmd === 'clear') { out.textContent = ''; return; }
  const match = cmd.match(/^open ([1-5])$/);
  if (match) return showDetails(projects[Number(match[1])-1]);
  out.textContent += '\n> '+cmd+'\n'+(Object.hasOwn(commands,cmd) ? commands[cmd] : 'Не знаю эту команду. Введи help.');
  field.scrollIntoView({block:'nearest'});
};
