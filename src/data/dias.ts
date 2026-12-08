// Edita aquí los mensajes de cada día.
// - titulo: lo que se ve al abrir la puerta.
// - mensaje: el texto principal (puedes usar varios párrafos con \n\n).
// - emoji: un icono decorativo.
// Los días se desbloquean según la fecha real (del 1 al 24 de diciembre).

export type Dia = {
  dia: number;
  emoji: string;
  titulo: string;
  mensaje: string;
};

export const dias: Dia[] = [
  { dia: 1, emoji: '🎄', titulo: 'Empieza la cuenta atrás', mensaje: 'Hoy empezamos esta cuenta atrás juntos. Cada puerta es un pequeño regalo para ti, porque me encantas.' },
  { dia: 2, emoji: '⭐', titulo: 'Lo que más me gusta de ti', mensaje: 'Tu forma de reírte cuando algo te hace mucha gracia. Me la guardo para siempre.' },
  { dia: 3, emoji: '☕', titulo: 'Un plan para el finde', mensaje: 'Café, manta y una peli que elijas tú. Yo pongo los snacks.' },
  { dia: 4, emoji: '🎁', titulo: 'Un recuerdo nuestro', mensaje: 'Me acuerdo de cada detalle de nuestro primer día juntos. Gracias por dejarme formar parte de tu vida.' },
  { dia: 5, emoji: '🌙', titulo: 'Buenas noches', mensaje: 'Que descanses muy bien. Mañana seguimos con la sorpresa.' },
  { dia: 6, emoji: '🧦', titulo: 'Cosas pequeñas', mensaje: 'Me gustan los detalles pequeños: que me guardes sitio, que me preguntes qué tal el día, que me mires así.' },
  { dia: 7, emoji: '🍪', titulo: 'Hornear juntos', mensaje: 'Hagamos galletas esta semana y dejemos que se quemen un poquito. Luego las comemos igual.' },
  { dia: 8, emoji: '🎶', titulo: 'Nuestra canción', mensaje: 'Pon la canción que siempre nos pone de buen humor y baila conmigo aunque sea en la cocina.' },
  { dia: 9, emoji: '✨', titulo: 'Algo que admiro', mensaje: 'Admiro lo valiente y lo cariñosa que eres. Siempre me inspiras a ser mejor.' },
  { dia: 10, emoji: '🧣', titulo: 'Abrigarte bien', mensaje: 'Hace frío, así que te mando un abrazo muy largo por aquí.' },
  { dia: 11, emoji: '🌟', titulo: 'Un deseo', mensaje: 'Para el año que viene deseo que sigamos cumpliendo planes, riéndonos y creciendo juntos.' },
  { dia: 12, emoji: '🎅', titulo: 'Misión secreta', mensaje: 'Tienes una misión: elegir un sitio al que quieras ir este invierno. Yo organizo el resto.' },
  { dia: 13, emoji: '🕯️', titulo: 'Luz de invierno', mensaje: 'Con cada vela encendida pienso en lo bonito que es tenerte cerca.' },
  { dia: 14, emoji: '🛍️', titulo: 'Un capricho', mensaje: 'Hoy te toca un capricho pequeño. Tú decides cuál.' },
  { dia: 15, emoji: '📖', titulo: 'Una historia', mensaje: 'Si pudiera escribir un libro, sería sobre nosotros y lo titularía "Lo mejor que me pasó".' },
  { dia: 16, emoji: '🍫', titulo: 'Dulce sorpresa', mensaje: 'Un poquito de chocolate para endulzarte el día. Te lo mereces todo.' },
  { dia: 17, emoji: '🌠', titulo: 'Mirando las estrellas', mensaje: 'Esta noche mira al cielo: yo estaré mirando la misma estrella y pensando en ti.' },
  { dia: 18, emoji: '🧸', titulo: 'Un abrazo', mensaje: 'Abrazo fuerte, de los que duran un buen rato. Sin prisa.' },
  { dia: 19, emoji: '🎨', titulo: 'Cosas que te quiero decir', mensaje: 'Te quiero por cómo eres, por lo que haces y por cómo me haces sentir cada día.' },
  { dia: 20, emoji: '🛷', titulo: 'Escapada de invierno', mensaje: 'Pronto saldremos de la ciudad a ver la nieve. Ya tengo el plan en mente.' },
  { dia: 21, emoji: '🌅', titulo: 'Solsticio', mensaje: 'Hoy es la noche más larga del año, pero siempre que estés conmigo se me hace corta.' },
  { dia: 22, emoji: '🥂', titulo: 'Brindis', mensaje: 'Por lo que hemos vivido y por lo que nos queda por vivir. Salud, mi amor.' },
  { dia: 23, emoji: '💌', titulo: 'Una carta', mensaje: 'Gracias por ser tú. Gracias por elegirme cada día. Eres lo más bonito que tengo.' },
  { dia: 24, emoji: '🕊️', titulo: 'Nochebuena', mensaje: 'Esta noche quiero estar contigo. Eres mi mejor regalo y ojalá este sea el primero de muchos juntos.' },
  { dia: 25, emoji: '💝', titulo: 'Feliz Navidad', mensaje: 'Feliz Navidad, mi amor. Gracias por este año y por todo lo que viene. Te quiero.' },
];
