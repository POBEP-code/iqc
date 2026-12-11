export type Lang='uk'|'pcm';
export const LANGS:Lang[]=['uk','pcm'];
export const CATS=[
{id:'psy',i:'🧠',q:{uk:'психологія мислення',pcm:'psychology mind thinking'}},
{id:'self',i:'🌱',q:{uk:'саморозвиток мотивація звички',pcm:'self improvement motivation habits'}},
{id:'phi',i:'🏛️',q:{uk:'філософія філософ',pcm:'philosophy philosopher'}},
{id:'sci',i:'🔬',q:{uk:'наука технології винахід',pcm:'science technology invention'}},
{id:'his',i:'📜',q:{uk:'історія цивілізація',pcm:'history civilisation'}},
{id:'art',i:'🎨',q:{uk:'мистецтво культура художник',pcm:'art culture artist'}},
{id:'mus',i:'🎬',q:{uk:'музика кіно режисер композитор',pcm:'music film musician actor'}},
{id:'com',i:'💬',q:{uk:'комунікація соціальні навички',pcm:'communication language speech'}},
{id:'edu',i:'🎓',q:{uk:'освіта навчання педагогіка',pcm:'education school learning'}},
{id:'hea',i:'🫀',q:{uk:'здоров’я спосіб життя харчування',pcm:'health food body medicine'}},
{id:'fin',i:'💰',q:{uk:'фінанси економіка інвестиції',pcm:'money economy business bank'}},
{id:'boo',i:'📚',q:{uk:'книга література письменник -incategory:"Російська література" -incategory:"Російські письменники" -incategory:"Російські поети"',pcm:'book literature writer'}},
{id:'fun',i:'✨',q:{uk:'цікаві факти феномен',pcm:'interesting facts record'}},
] as const;
const cat=(a:string[])=>Object.fromEntries(CATS.map((c,i)=>[c.id,a[i]]));
export const T={
uk:{app:'iqmaxx',home:'Головна',search:'Пошук',saved:'Обране',me:'Профіль',hello:'Добрий день',daily:'Стаття дня',digest:'Щоденна добірка',popular:'Популярне',fresh:'Нові публікації',cats:'Категорії',forYou:'Для вас',pickInt:'Оберіть інтереси в профілі — і тут з’являться рекомендації',pick:'Обрати інтереси',ph:'Пошук за назвою та змістом',empty:'Нічого не знайдено',err:'Не вдалося завантажити',retry:'Повторити',fav:'Обране',marks:'Закладки',hist:'Історія',none:'Поки порожньо',back:'Назад',read:'Прочитано',markRead:'Позначити прочитаним',summary:'Конспект',ask:'Запитайте за змістом статті',askBtn:'Знайти',noAns:'У статті не знайдено відповіді',reader:'Режим читання',share:'Поділитися',copied:'Посилання скопійовано',toUk:'Читати українською',toPcm:'Читати Nigerian Pidgin',translate:'Перекласти (Google)',name:'Ім’я',lang:'Мова',theme:'Тема',light:'Світла',dark:'Темна',auto:'Авто',size:'Розмір тексту',interests:'Інтереси',stats:'Прочитано статей',clear:'Видалити всі дані',sure:'Видалити всі локальні дані?',src:'Джерело: Вікіпедія, CC BY-SA 4.0',min:'хв',ans:'Відповідь зі статті',loc:'uk-UA',words:'слів',readTime:'хв читання',addFav:'До обраного',inFav:'В обраному',remove:'Видалити',general:'Загальне',toLib:'До бібліотеки',favEmpty:'Тут поки порожньо. Натисніть ☆ на сторінці статті — і вона збережеться в обраному.',cat:cat(['Психологія','Саморозвиток','Філософія','Наука','Історія','Мистецтво','Музика й кіно','Комунікація','Освіта','Здоров’я','Фінанси','Книги','Цікаві факти'])},
pcm:{loc:'en-NG',words:'words',readTime:'min to read',addFav:'Add to favourite',inFav:'For favourite',remove:'Remove',general:'General',toLib:'Go library',favEmpty:'Notin dey here yet. Tap ☆ for article page make e save here.',
app:'iqmaxx',home:'Hom',search:'Search',saved:'Favourite',me:'My Profile',hello:'How you dey',daily:'Story of di day',digest:'Today selection',popular:'Wetin pipo dey read',fresh:'New tins',cats:'Topics',forYou:'For you',pickInt:'Pick wetin you like for Profile, and recommendations go show for here',pick:'Pick wetin you like',ph:'Search by title or wetin dey inside',empty:'We no see anything',err:'E no load',retry:'Try again',fav:'Favourite',marks:'Bookmark',hist:'Wetin you don read',none:'Notin dey here yet',back:'Go back',read:'I don read am',markRead:'Mark say I don read am',summary:'Short gist',ask:'Ask question about dis article',askBtn:'Find',noAns:'We no see answer for di article',reader:'Reading mode',share:'Share',copied:'Link don copy',toUk:'Read am for Ukrainian',toPcm:'Read am for Pidgin',translate:'Translate (Google)',name:'Your name',lang:'Language',theme:'Theme',light:'Light',dark:'Dark',auto:'Auto',size:'Text size',interests:'Wetin you like',stats:'Articles wey you don read',clear:'Delete all my data',sure:'Delete all data for dis device?',src:'Source: Wikipedia, CC BY-SA 4.0',min:'min',ans:'Answer from di article',cat:cat(['Mind and Thinking','Self Development','Philosophy','Science and Tech','History','Art and Culture','Music and Film','How to Talk to Pipo','Education','Health and Life','Money Matter','Books','Interesting Tins'])},
};
export type Dict=(typeof T)['uk'];
const _parity:Dict=T.pcm;void _parity;
