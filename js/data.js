const CONFIG = {
  nombre: "Caricia",
  fechaInicio: "2026-09-29T21:00:00",
  ytId: "ObmXb67MWwc",
  ytUrl: "https://youtu.be/ObmXb67MWwc?si=37k_1gz1g6pwqrum"
};

const FRASES_CORTAS = [
  "Cada momento contigo se siente como un regalo",
  "Tu sonrisa tiene el poder de iluminar todo",
  "Contigo todo es más bonito y más real"
];

const RAZONES_BASE = [
  ["Tu dulzura sin filtro", "Hablas con una ternura que me desarma y me hace sentir en paz", "Tierna"],
  ["Cómo me pones nervioso", "Saber que te voy a ver me acelera el corazón de la forma más bonita", "Tierna"],
  ["La calma que me das", "Incluso en silencio estar cerca tuyo me da una tranquilidad enorme", "Tierna"],
  ["Tu mirada sincera", "Cuando me miras así siento que todo lo demás pasa a segundo plano", "Tierna"],
  ["Lo sensible que eres", "Sientes las cosas de verdad y eso hace que todo a tu lado se sienta vivo", "Tierna"],
  ["Cómo cuidas los detalles", "A veces un gesto chiquito tuyo me deja pensando todo el día", "Tierna"],
  ["Tu lado más suave", "Cuando bajas la guardia y te muestras tierna me enamora más tu esencia", "Tierna"],
  ["Los abrazos que dan hogar", "Abrazarte se siente como encontrar un lugar seguro después de todo", "Tierna"],
  ["Tu voz cuando estás tranquila", "Tiene algo que baja el ruido del mundo y me hace escucharte con más ganas", "Tierna"],
  ["Ese primer beso que no olvido", "Esa madrugada quedó marcada en mí de una manera que todavía me sorprende", "Tierna"],
  ["Lo bonito de verte ser tú", "No tienes que actuar ni aparentar nada y así tal cual me encantas", "Tierna"],

  ["Tu lado pervertidito", "Que pases de lo más tierna a tirar comentarios picarescos me toma desprevenido y me encanta", "Atrevida"],
  ["El contraste de tus facetas", "Tener esa mezcla entre dulzura y picardía hace que contigo nunca haya monotonía", "Atrevida"],
  ["Cómo sueltas indirectas con chispa", "Cuando dices algo con doble sentido y mantienes la calma me haces reír y ponerme atento", "Atrevida"],
  ["La química cuando nos acercamos", "Se siente en el aire y en el cuerpo cuando la conversación se vuelve más cómplice", "Atrevida"],
  ["Tu confianza sin tabúes", "Poder hablar de cosas íntimas o atrevidas sin fingir mojigatería se siente súper real", "Atrevida"],
  ["Esa chispa que enciende todo", "Un comentario tuyo basta para cambiar el ambiente por completo", "Atrevida"],
  ["Cómo juegas con los silencios", "A veces no hace falta decir nada para notar lo atrevida que puedes ser", "Atrevida"],
  ["Que no te asusta lo intenso", "Cuando hay tensión bonita o ganas reales no te escondes detrás de máscaras", "Atrevida"],
  ["Lo impredecible de tu picardía", "Justo cuando creo que ya conozco tu lado dulce sacas tu lado más atrevido", "Atrevida"],
  ["Cómo me haces sentir en la piel", "No es solo cabeza es sentirlo en la piel en las manos y en todo el cuerpo", "Atrevida"],
  ["Esa complicidad a solas", "Cuando estamos solos la confianza se nota en cada mirada y cada broma", "Atrevida"],

  ["Lo divertida que eres", "Contigo las risas salen solas sin forzar chistes ni actuar", "Divertida"],
  ["Las charlas contigo", "Contigo cualquier tema se vuelve interesante y las horas desaparecen", "Divertida"],
  ["Tu humor espontáneo", "Dices ocurrencias en el momento exacto y me sacas una risa genuina", "Divertida"],
  ["Cómo me haces reír hasta tarde", "Hablando contigo se me pasa el cansancio de todo el día", "Divertida"],
  ["Que no te tomas todo tan en serio", "Saber reírnos de cosas simples hace que estar contigo sea ligero", "Divertida"],
  ["Tus reacciones naturales", "La forma en que te sorprendes o te ríes es súper auténtica", "Divertida"],
  ["Las ocurrencias en cada salida", "Desde una pizza o un pollito hasta cualquier plan simple se vuelve divertido", "Divertida"],
  ["Lo bien que encajamos charlando", "Me encanta hablar contigo y te lo repetiría mil veces sin cansarme", "Divertida"],
  ["Tu energía cuando estás animada", "Cuando estás contenta contagias ganas de disfrutar el momento", "Divertida"],
  ["Que haces simple lo cotidiano", "Incluso un café o una caminata contigo se siente distinto", "Divertida"],
  ["Las ganas de hacer locuras sanas", "Contigo me nace animarme a cosas inesperadas solo porque se trata de ti", "Divertida"],

  ["Que dices las cosas directas", "No andas con rodeos raros cuando algo te gusta o te molesta y eso lo valoro muchísimo", "Directa"],
  ["Cómo te expresas de bien", "Sabes decir lo que piensas con claridad y sin complicar las cosas", "Directa"],
  ["Tu franqueza al hablar", "Prefiero mil veces tu sinceridad directa que palabras bonitas vacías", "Directa"],
  ["Que no me haces adivinar todo", "Cuando hablas claro ahorras confusiones y construyes confianza real", "Directa"],
  ["Tu seguridad para decir lo que sientes", "Tener la valentía de hablar de frente muestra carácter", "Directa"],
  ["Cómo pones los puntos sobre las íes", "Cuando hablas serio y directo se nota que sabes lo que quieres", "Directa"],
  ["La honestidad de tus miedos", "Contarme lo que te da miedo o te frena me hace querer cuidarte mejor", "Directa"],
  ["Que no finges gusto donde no hay", "Si algo te gusta se nota y si no también eso es ser real", "Directa"],
  ["Tu forma clara de comunicar", "Entenderte es fácil porque dices lo que pasa tal cual es", "Directa"],
  ["El respeto con el que hablas", "Incluso cuando eres directa mantienes tu forma de ser", "Directa"],
  ["Que me hablas sin máscaras", "Estar contigo no se siente como un juego de apariencias", "Directa"],

  ["Lo mucho que trabajas", "Ver que te esfuerzas en tu trabajo me genera un respeto enorme", "Esfuerzo"],
  ["Tu disciplina para estudiar", "Sacar tiempo y energía para estudiar dice mucho de lo que quieres lograr", "Esfuerzo"],
  ["Cómo te esfuerzas cada día", "No te quedas esperando que las cosas caigan del cielo sino que le metes ganas", "Esfuerzo"],
  ["Tu responsabilidad real", "Cumplir con tus obligaciones aunque estés cansada es admirable", "Esfuerzo"],
  ["Las ganas de salir adelante", "Ver tu empuje me motiva a mí también a mejorar cada día", "Esfuerzo"],
  ["Cómo manejas días pesados", "A pesar del cansancio del trabajo y los estudios sigues adelante", "Esfuerzo"],
  ["Tu compromiso con tus metas", "Tomarte en serio lo que estudias y haces habla de tu madurez", "Esfuerzo"],
  ["El valor del esfuerzo diario", "Me gusta admirar a alguien que construye lo suyo con trabajo real", "Esfuerzo"],
  ["Cómo sacas tiempo a pesar de todo", "Que aun con tus ocupaciones busques momentos para hablar es algo que valoro", "Esfuerzo"],
  ["Tu constancia silenciosa", "No necesitas presumir tu esfuerzo para que se note que eres luchadora", "Esfuerzo"],
  ["Que me inspiras a ser mejor", "Ver tu esfuerzo me da ganas de demostrar con hechos hasta dónde puedo llegar", "Esfuerzo"],

  ["Que seas mi enamorada", "Quiero dar el paso contigo con calma con cariño y sin presiones", "Lo que quiero"],
  ["Pasar todo el domingo 20 contigo", "Quiero un día entero sin reloj para estar solo contigo y cuidarte", "Lo que quiero"],
  ["Elegirnos todos los días", "Yo siempre te elegiré y quiero ser esa persona a la que tú eliges", "Lo que quiero"],
  ["Abrazarte cuando quieras y cuando no", "Quiero abrazarte en tus días buenos y también cuando necesites un respiro", "Lo que quiero"],
  ["Cuidar tu libertad y tus amistades", "Quiero que seas libre con tus amigos y tus historias sin que nada te limite", "Lo que quiero"],
  ["Demostrarte con hechos que no cambio", "No quiero que quede en palabras bonitas del inicio sino en constancia real", "Lo que quiero"],
  ["No rendirme contigo", "Aunque hoy sientas solo gusto no me voy a rendir ni a apurarte", "Lo que quiero"],
  ["Estar en los días buenos y difíciles", "Quiero acompañarte no solo cuando todo es fácil sino también cuando pesa", "Lo que quiero"],
  ["Seguir sumando salidas y risas", "Desde la primera pizza hasta todo lo que está por venir contigo", "Lo que quiero"],
  ["Que sepas lo mucho que vales", "Quiero recordarte siempre lo valiosa que eres por fuera y por dentro", "Lo que quiero"]
];

const MATICES_EXTRA = [
  "Y cada vez que lo pienso me sigue gustando más",
  "Es de esas cosas tuyas que no pasan desapercibidas",
  "Cuando lo noto confirma aún más lo mucho que me atraes",
  "Me hace querer cuidarte y estar más presente para ti",
  "Hace que cualquier rato a tu lado valga doble"
];

const SORPRESAS_COFRE = [
  "Sorpresa 1: Caer de improviso con un detalle rico o una nota en un día normal solo para verte sonreír",
  "Sorpresa 2: Cumplir lo de bailar en medio de una plaza o cantarte si tú me das luz verde",
  "Sorpresa 3: Armar un plan sin horario el domingo 20 donde el único objetivo sea disfrutar el rato",
  "Sorpresa 4: Mandarte una nota de voz o mensaje de madrugada diciéndote todo lo que no cupo en el día",
  "Sorpresa 5: Inventar un plan de comida o café en un lugar nuevo que no hayamos visitado juntos"
];

const BURLAS_NO = [
  "Por ahí no es",
  "Se movió otra vez",
  "Intenta darle al Sí",
  "Casi lo atrapas",
  "El Sí ya está gigante"
];

const FOTOS = [
  ["https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=75", "Nuestra primera pizza (29/09 - 9 p. m.)"],
  ["https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=75", "Pollito (07/10)"],
  ["https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=75", "Planchita (14/10)"],
  ["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=75", "Un café (28/10)"],
  ["https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=75", "Sauna (31/10)"],
  ["https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=75", "Cine (02/11)"],
  ["https://images.unsplash.com/photo-1516589091380-5d8e87df9c99?auto=format&fit=crop&w=800&q=75", "Nuestro primer beso (03/11)"],
  ["https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=75", "19/11 · Pollito en Pollos Copacabana"],
  ["https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=800&q=75", "Viernes 11/12 · Bebidas y juego de mesa"],
  ["https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=75", "Miércoles 16/12 · Beso inesperado"]
];
