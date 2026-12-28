export const halls=[
{id:'white',name:'Белый зал',tag:'DAYLIGHT',area:85,height:4.5,cyclorama:true,light:'Импульсный',price:12000,image:'white',alt:'Светлая студия с белой циклорамой',description:'Пространство с белой циклорамой и большими окнами для портретной, предметной и fashion-съёмки.',included:'2 моноблока Godox · 2 софтбокса · отражатель'},
{id:'sand',name:'Песочный зал',tag:'INTERIOR',area:55,height:3.5,cyclorama:false,light:'Постоянный',price:9000,image:'sand',alt:'Тёплый бежевый интерьер фотостудии',description:'Тёплые натуральные фактуры, лаконичная мебель и мягкий свет для lifestyle и коммерческих съёмок.',included:'2 LED-панели · стойки · отражатель'},
{id:'black',name:'Чёрный зал',tag:'BLACK BOX',area:70,height:4,cyclorama:true,light:'Постоянный',price:11000,image:'black',alt:'Тёмная студия с профессиональным освещением',description:'Контролируемое тёмное пространство для контрастных кадров, видео и экспериментов со светом.',included:'2 LED-трубки · 2 RGB-светильника · стойки'}];
export const gear=[
{id:'g1',name:'Godox AD600 Pro',category:'Импульсный свет',spec:'600 Дж',price:2500,available:true},
{id:'g2',name:'Aputure 300d II',category:'Постоянный свет',spec:'350 Вт / 5600 K',price:3500,available:true},
{id:'g3',name:'Nanlite PavoTube 30C',category:'RGB-свет',spec:'30 Вт',price:1800,available:true},
{id:'g4',name:'Octabox 120',category:'Модификатор',spec:'120 см',price:1000,available:true},
{id:'g5',name:'Проектор Godox',category:'Модификатор',spec:'85 мм',price:2000,available:false}];
export const money=(v)=>new Intl.NumberFormat('ru-KZ').format(v)+' ₸';
export function totalPrice(hallId,ids,hours){return ((halls.find(h=>h.id===hallId)?.price||0)+gear.filter(g=>g.available&&ids.includes(g.id)).reduce((s,g)=>s+g.price,0))*Number(hours||0);}
export function localDate(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
export function validateBooking(v){const e={};if(!halls.some(h=>h.id===v.hall))e.hall='Выберите зал.';if(!v.date||v.date<localDate())e.date='Выберите сегодня или будущую дату.';if(!v.time||Number(v.time.split(':')[0])+Number(v.hours)>22||Number(v.time.split(':')[0])<9)e.time='Выберите время в пределах 09:00–22:00.';if(![1,2,3,4,5,6].includes(Number(v.hours)))e.hours='Выберите длительность.';if(v.date===localDate()&&v.time&&new Date(v.date+'T'+v.time)<=new Date())e.time='Выберите время позже текущего.';if(v.name.trim().length<2)e.name='Введите имя (не менее 2 символов).';if(!/^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?[\d\s()\-]{10,18})$/.test(v.contact.trim())||(!v.contact.includes('@')&&v.contact.replace(/\D/g,'').length<10))e.contact='Введите корректный телефон или email.';if(!v.consent)e.consent='Подтвердите согласие.';return e;}
