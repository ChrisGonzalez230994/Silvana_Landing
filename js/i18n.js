/* Traduzioni della landing: italiano (lingua base), inglese e spagnolo.
   L'italiano è il testo scritto in index.html: qui sotto ci sono solo le stringhe
   che vivono in JavaScript (recensioni, messaggi WhatsApp...) e le versioni EN / ES.
   Per cambiare un testo: cerca la sua chiave (data-i18n="...") in index.html. */
(() => {
  const LANGS = ['it', 'en', 'es'];

  const DICT = {
    it: {
      'meta.title': "Silvana Mascagni · Consulente d'immagine & personal shopper",
      'nav.open': 'Apri il menu', 'nav.close': 'Chiudi il menu',
      'hero.seasonHint': 'Che stagione sei? Scegli i tuoi colori',
      'hero.palette': 'Palette {n}',
      'season.primavera': 'Primavera', 'season.estate': 'Estate', 'season.autunno': 'Autunno', 'season.inverno': 'Inverno',
      'rec.stars': '5 stelle su 5',
      'src.google': 'Recensione Google', 'src.msg': 'Messaggio di una cliente', 'src.armo': 'Armocromia',
      'src.avf': 'Armocromia, viso e figura', 'src.cfs': 'Colori, forme e stile', 'src.abf': 'Armocromia, body e facial shape',
      'wa.default': 'Ciao Silvana! Vorrei informazioni sulle tue consulenze.',
      'wa.hi': 'Ciao Silvana! Sono {n}.', 'wa.int': 'Mi interessa: {s}.', 'wa.mod': 'Modalità: {m}.',
      'rv.1': 'Il suo approccio è accogliente e mai giudicante: con lei impari a riconoscere i colori che ti valorizzano davvero, ma soprattutto a guardarti con occhi diversi, più consapevoli e più gentili.',
      'rv.2': 'Se negli anni impariamo a capire quali colori ci stanno meglio, lo stesso non è così scontato per le forme. Silvana in questo è stata veramente una guida chiara e professionale. Ha questo dono meraviglioso di metterti sin da subito a tuo agio e di farti sentire capita e ascoltata.',
      'rv.3': 'Mi hai aiutato a trovare tra i vestiti che avevo già delle nuove combinazioni. Adesso quando apro l’armadio trovo vestiti che mi piacciono e che mi valorizzano. Grazie di cuore 🤍',
      'rv.4': 'Rende il mondo della consulenza d’immagine alla portata di chiunque. Non è necessario essere appassionata di moda, anzi! Silvana ti dona gli strumenti per navigare nel mondo fashion con efficacia e consapevolezza.',
      'rv.5': 'Con i tuoi consigli ho fatto un figurone un’altra volta! Mi sono sentita bella e per la prima volta apprezzo i complimenti perché mi sento esattamente come mi dicono! Grazie grazie grazie! 💜',
      'rv.6': 'La consulenza è stata piacevole e divertente, Silvana è stata scrupolosa e attenta. Consiglio di provare questa esperienza con lei!',
      'rv.7': 'Mi ha aiutato a comprendere non solo quello che mi poteva stare meglio, ma anche ad acquistare sicurezza nel fare shopping in modo consapevole… un valido aiuto per le persone un po’ “indecise” come me ☺️',
      'rv.8': 'Ogni domanda, dubbio, incertezza vengono esposti senza mai l’impressione di essere giudicata. È come se ti cucisse su misura ciò che è adatto a te come persona, così alla prossima sessione di shopping potrai andare a colpo sicuro.',
      'rv.9': 'Con Silvana abbiamo fatto un bellissimo percorso sulla mia immagine. Competente ed empatica, la sua passione è travolgente. Il mio armadio lo sento sempre più mio e guardandomi allo specchio mi vedo sempre più bella!',
      'rv.10': 'Non si è limitata a darmi nozioni teoriche, ma ha fatto in modo che le comprendessi appieno, mostrandomi anche in pratica come applicare i suoi consigli. Mi ha fatto sentire supportata e mai sola nel processo.',
      'rv.11': 'Non avendo mai fatto una seduta di armocromia, struccata e coi capelli coperti è stato facile demoralizzarsi. Ma Silvana è stata bravissima nel farmi scoprire i colori e le forme che mi valorizzano, facendomi sentire tranquilla. Super competente, simpatica e soprattutto empatica!',
      'rv.12': 'Ho fatto la consulenza di armocromia, facial e body shape: è stata attenta, meticolosa, mi ha trasmesso sicurezza e passione. È la persona giusta che ti apre la porta verso questo mondo infinito. Grazie Silvana!',
    },

    en: {
      'meta.title': 'Silvana Mascagni · Image consultant & personal shopper',
      'meta.desc': 'Colour analysis, face and body shape analysis, accessories and personal shopping. Silvana Mascagni helps you discover the colours, shapes and style that truly flatter you.',
      'meta.ogTitle': 'Silvana Mascagni · Image consultant',
      'meta.ogDesc': 'Discover the colours, shapes and style that truly flatter you. Book your consultation.',
      'skip': 'Skip to content',
      'lang.label': 'Language',
      'nav.home': 'Silvana Mascagni, back to the top', 'nav.menu': 'Main menu', 'nav.open': 'Open the menu', 'nav.close': 'Close the menu',
      'nav.chi': 'About me', 'nav.servizi': 'Services', 'nav.come': 'How I work', 'nav.cons': 'Sessions', 'nav.rec': 'Reviews', 'nav.cont': 'Contact', 'nav.cta': 'Book',
      'hero.tag': 'Image consultant &amp; personal shopper',
      'hero.h1': [['Your', 'world'], 'in colour'],
      'hero.lead': 'Colour analysis, face and body shape analysis, personal style. I’ll guide you to discover the colours and shapes that truly flatter you.',
      'hero.cta1': 'Book a consultation', 'hero.cta2': 'Discover the services',
      'hero.seasonsAria': 'Pick a season: the page changes colour',
      'hero.seasonHint': 'Which season are you? Pick your colours',
      'hero.palette': '{n} palette',
      'season.primavera': 'Spring', 'season.estate': 'Summer', 'season.autunno': 'Autumn', 'season.inverno': 'Winter',
      'hero.reset': 'Back to the original palette', 'hero.scroll': 'Scroll', 'hero.say': 'Hi, I’m',
      'cursor.hello': 'Hello!', 'cursor.drag': 'Drag',
      'mq.1': 'Colour analysis', 'mq.2': 'colours', 'mq.3': 'Face analysis', 'mq.4': 'shapes', 'mq.5': 'Body shape', 'mq.6': 'style', 'mq.7': 'Personal shopper',
      'chi.alt': 'Advanced image consultant &amp; personal shopper diploma, Italian Image Institute, 2024',
      'chi.h2': 'the value of <span class="script">expertise</span>',
      'chi.tag': 'About me',
      'chi.p1': 'I love to laugh, my world is full of <b>colour</b> and I look for beauty in everything around me.',
      'chi.p2': 'Discovering the <b>uniqueness</b> within each of us is my passion: that’s how I fell in love with image consulting.',
      'chi.p3': 'An image consultant brings out the best in you and guides you in highlighting your strengths (and there always are some!). That’s exactly what excites me: taking care of the person in front of me and helping them discover new sides of themselves to <b>love</b>.',
      'chi.dip': '<small>Advanced Diploma · 2024</small>Image consultant &amp; personal shopper<br><i>Italian Image Institute by Rossella Migliaccio</i>',
      'serv.tag': 'Services',
      'serv.h2': 'here to help you <span class="script">shine</span>',
      'serv.intro': 'Every consultation is tailor-made: choose a single one or build a complete journey with me.',
      'c1.h': 'Colour analysis', 'c1.p': 'With colour drapes we discover your season and the “friendly” colours that light up your face.', 'c1.l1': 'Colour drape analysis', 'c1.l2': 'Your personal palette',
      'c2.h': 'Face analysis', 'c2.p': 'Shapes and proportions to understand which haircuts, hairstyles, necklines and jewellery flatter you.', 'c2.l1': 'Facial shape', 'c2.l2': 'Balance point',
      'c3.h': 'Body shape', 'c3.p': 'Proportions, centre of gravity and volumes of your figure: the garments and cuts that enhance your body.', 'c3.l1': 'Body shape', 'c3.l2': 'Practical guidelines',
      'c4.h': 'Accessories', 'c4.p': 'How to use accessories to enhance your strengths, and the logic behind choosing them.',
      'c5.h': 'Wardrobe &amp; personal shopping', 'c5.p': 'New combinations with what you already own, and mindful shopping you can be sure of.',
      'feat.s': 'the full journey', 'feat.h': 'Colours, shapes and style', 'feat.l1': 'Colour analysis', 'feat.l2': 'Face and body analysis', 'feat.l3': 'Personal style', 'feat.btn': 'Ask for info',
      'serv.note': 'In person or online: message me for duration, format and availability.',
      'come.tag': 'How I work',
      'come.h2': 'step by <span class="script">step</span>',
      'come.intro': 'A warm approach that never judges, with practical advice you can use straight away.',
      's1.n': 'one', 's1.h': 'We get to know each other', 's1.p': 'You message me on WhatsApp, tell me about yourself and together we choose the right consultation.',
      's2.n': 'two', 's2.h': 'The session', 's2.p': 'I explain simply what I analyse and why, in a relaxed atmosphere where you can feel at ease.',
      's3.n': 'three', 's3.h': 'The discoveries', 's3.p': 'Colours, shapes and proportions: not just theory, I show you in practice how to apply every tip.',
      's4.n': 'four', 's4.h': 'Your style', 's4.p': 'You take home clear guidelines for dressing, putting outfits together and shopping mindfully.',
      'cons.tag': 'The sessions',
      'cons.h2': 'moments <span class="script">in person</span>',
      'cons.prev': 'Previous photo', 'cons.next': 'Next photo', 'cons.strip': 'Gallery of the sessions',
      'f1': 'Face analysis<small>Which haircuts flatter you most</small>',
      'f1.alt': 'Silvana measures a client’s face with a tape measure',
      'f2': 'Balance point<small>Where to place necklines, necklaces and accessories</small>',
      'f2.alt': 'Silvana finds a client’s balance point',
      'f3': 'Body shape<small>Proportions, centre of gravity and volumes</small>',
      'f3.alt': 'Silvana measures body proportions with a tape measure',
      'f4': 'Accessories<small>How to choose them to enhance your strengths</small>',
      'f4.alt': 'Silvana measures facial features to choose accessories',
      'f5': 'Colour analysis<small>Drapes, palettes and lots of discoveries</small>',
      'f5.alt': 'Colour drapes, palettes and colour analysis folders on the table',
      'rec.tag': 'Kind words',
      'rec.h2': 'messages that bring <span class="script">joy</span>',
      'rec.note': 'Reviews translated from Italian.',
      'rec.more': 'Read more reviews', 'rec.stars': '5 out of 5 stars',
      'src.google': 'Google review', 'src.msg': 'Message from a client', 'src.armo': 'Colour analysis',
      'src.avf': 'Colour, face and body analysis', 'src.cfs': 'Colours, shapes and style', 'src.abf': 'Colour analysis, body and facial shape',
      'rv.1': 'Her approach is warm and never judgemental: with her you learn to recognise the colours that truly flatter you, but above all to look at yourself with different eyes, more aware and kinder.',
      'rv.2': 'Over the years we learn which colours suit us best, but the same isn’t so obvious for shapes. Silvana was truly a clear and professional guide. She has this wonderful gift of putting you at ease straight away and making you feel understood and listened to.',
      'rv.3': 'You helped me find new combinations among the clothes I already had. Now when I open my wardrobe I find clothes I like and that flatter me. Thank you from the bottom of my heart 🤍',
      'rv.4': 'She makes image consulting accessible to anyone. You don’t need to be passionate about fashion, quite the opposite! Silvana gives you the tools to navigate the fashion world effectively and mindfully.',
      'rv.5': 'Thanks to your advice I made a great impression once again! I felt beautiful, and for the first time I enjoy compliments because I feel exactly the way people describe me! Thank you, thank you, thank you! 💜',
      'rv.6': 'The consultation was pleasant and fun, Silvana was thorough and attentive. I recommend trying this experience with her!',
      'rv.7': 'She helped me understand not only what suits me best, but also to gain confidence and shop mindfully… a real help for slightly “indecisive” people like me ☺️',
      'rv.8': 'Every question, doubt and uncertainty can be raised without ever feeling judged. It’s as if she tailors what suits you as a person, so on your next shopping trip you’ll know exactly what to choose.',
      'rv.9': 'With Silvana I went on a wonderful journey around my image. Skilled and empathetic, her passion is contagious. My wardrobe feels more and more like mine, and when I look in the mirror I see myself more and more beautiful!',
      'rv.10': 'She didn’t just give me theory: she made sure I fully understood it, showing me in practice how to apply her advice. She made me feel supported and never alone in the process.',
      'rv.11': 'Having never done a colour analysis session, sitting there without make-up and with my hair covered, it was easy to feel discouraged. But Silvana was brilliant at helping me discover the colours and shapes that flatter me, making me feel at ease. Super skilled, friendly and above all empathetic!',
      'rv.12': 'I had the colour analysis, facial and body shape consultation: she was attentive and meticulous, and passed on confidence and passion. She’s the right person to open the door to this endless world. Thank you, Silvana!',
      'cont.tag': 'Contact',
      'cont.h2': 'Book your <span class="script">consultation</span>',
      'cont.p': 'Fill in the form: WhatsApp will open with your message already written. I’ll get back to you as soon as I can!',
      'f.nome': 'Name', 'f.nomePh': 'Your name', 'f.nomeErr': 'Please write your name.',
      'f.mod': 'Format', 'f.o1': 'In person', 'f.o2': 'Online', 'f.o3': 'Not sure yet',
      'f.int': 'You’re interested in',
      'chip.armocromia': 'Colours', 'chip.armocromia.v': 'Colour analysis',
      'chip.viso': 'Face', 'chip.viso.v': 'Face analysis',
      'chip.corpo': 'Body', 'chip.corpo.v': 'Body shape',
      'chip.accessori': 'Accessories', 'chip.accessori.v': 'Accessories',
      'chip.armadio': 'Wardrobe &amp; shopping', 'chip.armadio.v': 'Wardrobe and personal shopping',
      'chip.percorso': 'Full journey', 'chip.percorso.v': 'Full journey',
      'f.msg': 'Tell me about yourself', 'f.msgPh': 'What would you like to discover?',
      'f.send': 'Send on WhatsApp', 'f.fine': 'WhatsApp will open with your message ready: just tap send.',
      'wa.float': 'Message me on WhatsApp',
      'wa.default': 'Hi Silvana! I’d like some information about your consultations.',
      'wa.hi': 'Hi Silvana! I’m {n}.', 'wa.int': 'I’m interested in: {s}.', 'wa.mod': 'Format: {m}.',
      'foot.tag': 'Silvana Mascagni · Image consultant &amp; personal shopper',
      'foot.nav': 'Footer links', 'foot.by': 'Website by',
    },

    es: {
      'meta.title': 'Silvana Mascagni · Asesora de imagen y personal shopper',
      'meta.desc': 'Armocromía, análisis del rostro y de la figura, accesorios y personal shopper. Silvana Mascagni te ayuda a descubrir los colores, las formas y el estilo que realmente te favorecen.',
      'meta.ogTitle': 'Silvana Mascagni · Asesora de imagen',
      'meta.ogDesc': 'Descubre los colores, las formas y el estilo que realmente te favorecen. Reserva tu consulta.',
      'skip': 'Ir al contenido',
      'lang.label': 'Idioma',
      'nav.home': 'Silvana Mascagni, volver al inicio', 'nav.menu': 'Menú principal', 'nav.open': 'Abrir el menú', 'nav.close': 'Cerrar el menú',
      'nav.chi': 'Quién soy', 'nav.servizi': 'Servicios', 'nav.come': 'Cómo trabajo', 'nav.cons': 'Consultas', 'nav.rec': 'Opiniones', 'nav.cont': 'Contacto', 'nav.cta': 'Reservar',
      'hero.tag': 'Asesora de imagen &amp; personal shopper',
      'hero.h1': [['Tu', 'mundo'], 'a colores'],
      'hero.lead': 'Armocromía, análisis del rostro y de la figura, estilo personal. Te acompaño a descubrir los colores y las formas que realmente te favorecen.',
      'hero.cta1': 'Reserva una consulta', 'hero.cta2': 'Descubre los servicios',
      'hero.seasonsAria': 'Elige una estación: la página cambia de colores',
      'hero.seasonHint': '¿Qué estación eres? Elige tus colores',
      'hero.palette': 'Paleta {n}',
      'season.primavera': 'Primavera', 'season.estate': 'Verano', 'season.autunno': 'Otoño', 'season.inverno': 'Invierno',
      'hero.reset': 'Volver a la paleta original', 'hero.scroll': 'Desliza', 'hero.say': 'Encantada,',
      'cursor.hello': '¡Hola!', 'cursor.drag': 'Arrastra',
      'mq.1': 'Armocromía', 'mq.2': 'colores', 'mq.3': 'Análisis del rostro', 'mq.4': 'formas', 'mq.5': 'Body shape', 'mq.6': 'estilo', 'mq.7': 'Personal shopper',
      'chi.alt': 'Diploma Advanced de asesora de imagen y personal shopper, Italian Image Institute, 2024',
      'chi.h2': 'el valor de la <span class="script">profesionalidad</span>',
      'chi.tag': 'Quién soy',
      'chi.p1': 'Me encanta reír, mi mundo es a <b>colores</b> y busco la belleza en todo lo que me rodea.',
      'chi.p2': 'Descubrir la <b>singularidad</b> que hay en cada uno de nosotros es mi pasión: así me enamoré de la asesoría de imagen.',
      'chi.p3': 'La asesora de imagen te pone en valor y te guía para resaltar tus puntos fuertes (¡que siempre los hay!). Eso es justamente lo que me entusiasma: cuidar a quien tengo delante y ayudarle a descubrir nuevas facetas de sí para <b>amar</b>.',
      'chi.dip': '<small>Diploma Advanced · 2024</small>Asesora de imagen y personal shopper<br><i>Italian Image Institute de Rossella Migliaccio</i>',
      'serv.tag': 'Servicios',
      'serv.h2': 'aquí para <span class="script">realzarte</span>',
      'serv.intro': 'Cada consulta es a medida: puedes elegir una o construir conmigo un recorrido completo.',
      'c1.h': 'Armocromía', 'c1.p': 'Con los paños de color descubrimos tu estación y los colores “amigos” que iluminan tu rostro.', 'c1.l1': 'Análisis con paños de color', 'c1.l2': 'Tu paleta personal',
      'c2.h': 'Análisis del rostro', 'c2.p': 'Formas y proporciones para entender qué cortes de pelo, peinados, escotes y joyas te favorecen.', 'c2.l1': 'Facial shape', 'c2.l2': 'Balance point',
      'c3.h': 'Formas del cuerpo', 'c3.p': 'Proporciones, centro de gravedad y volúmenes de la figura: las prendas y los cortes que realzan tu cuerpo.', 'c3.l1': 'Body shape', 'c3.l2': 'Pautas prácticas',
      'c4.h': 'Accesorios', 'c4.p': 'Cómo usar los accesorios para resaltar tus puntos fuertes y con qué lógica elegirlos.',
      'c5.h': 'Armario &amp; personal shopper', 'c5.p': 'Nuevas combinaciones con lo que ya tienes y compras conscientes, sin margen de error.',
      'feat.s': 'recorrido completo', 'feat.h': 'Colores, formas y estilo', 'feat.l1': 'Armocromía', 'feat.l2': 'Análisis del rostro y de la figura', 'feat.l3': 'Estilo personal', 'feat.btn': 'Pide información',
      'serv.note': 'Presencial u online: escríbeme para conocer duración, modalidad y disponibilidad.',
      'come.tag': 'Cómo trabajo',
      'come.h2': 'paso a <span class="script">paso</span>',
      'come.intro': 'Un enfoque cálido y que nunca juzga, con consejos prácticos para aplicar desde el primer día.',
      's1.n': 'uno', 's1.h': 'Nos conocemos', 's1.p': 'Me escribes por WhatsApp, me cuentas de ti y elegimos juntas la consulta adecuada.',
      's2.n': 'dos', 's2.h': 'El encuentro', 's2.p': 'Te explico de forma sencilla qué analizo y por qué, en un clima sereno en el que te sientas a gusto.',
      's3.n': 'tres', 's3.h': 'Los descubrimientos', 's3.p': 'Colores, formas y proporciones: no solo teoría, te muestro en la práctica cómo aplicar cada consejo.',
      's4.n': 'cuatro', 's4.h': 'Tu estilo', 's4.p': 'Te llevas a casa pautas claras para vestirte, combinar y comprar de forma consciente.',
      'cons.tag': 'Las consultas',
      'cons.h2': 'momentos <span class="script">en vivo</span>',
      'cons.prev': 'Foto anterior', 'cons.next': 'Foto siguiente', 'cons.strip': 'Galería de las consultas',
      'f1': 'Análisis del rostro<small>Qué cortes de pelo te favorecen más</small>',
      'f1.alt': 'Silvana mide el rostro de una clienta con la cinta métrica',
      'f2': 'Balance point<small>Dónde ubicar escotes, collares y accesorios</small>',
      'f2.alt': 'Silvana encuentra el balance point de una clienta',
      'f3': 'Formas del cuerpo<small>Proporciones, centro de gravedad y volúmenes</small>',
      'f3.alt': 'Silvana mide las proporciones del cuerpo con la cinta métrica',
      'f4': 'Accesorios<small>Cómo elegirlos para resaltar tus puntos fuertes</small>',
      'f4.alt': 'Silvana mide los rasgos del rostro para elegir los accesorios',
      'f5': 'Armocromía<small>Paños, paletas y muchos descubrimientos</small>',
      'f5.alt': 'Paños de color, paletas y carpetas de armocromía sobre la mesa',
      'rec.tag': 'Dicen de mí',
      'rec.h2': 'mensajes que traen <span class="script">alegría</span>',
      'rec.note': 'Reseñas traducidas del italiano.',
      'rec.more': 'Leer más reseñas', 'rec.stars': '5 de 5 estrellas',
      'src.google': 'Reseña de Google', 'src.msg': 'Mensaje de una clienta', 'src.armo': 'Armocromía',
      'src.avf': 'Armocromía, rostro y figura', 'src.cfs': 'Colores, formas y estilo', 'src.abf': 'Armocromía, body y facial shape',
      'rv.1': 'Su enfoque es cálido y nunca juzga: con ella aprendes a reconocer los colores que realmente te favorecen, pero sobre todo a mirarte con otros ojos, más conscientes y más amables.',
      'rv.2': 'Si con los años aprendemos qué colores nos quedan mejor, con las formas no es tan evidente. En esto Silvana fue de verdad una guía clara y profesional. Tiene el don maravilloso de hacerte sentir cómoda desde el primer momento, comprendida y escuchada.',
      'rv.3': 'Me ayudaste a encontrar nuevas combinaciones con la ropa que ya tenía. Ahora, cuando abro el armario, encuentro prendas que me gustan y que me favorecen. Gracias de corazón 🤍',
      'rv.4': 'Pone la asesoría de imagen al alcance de cualquiera. No hace falta ser una apasionada de la moda, ¡todo lo contrario! Silvana te da las herramientas para moverte en el mundo de la moda con eficacia y conciencia.',
      'rv.5': '¡Con tus consejos volví a causar sensación! Me sentí guapa y por primera vez disfruto de los cumplidos, porque me siento exactamente como me dicen. ¡Gracias, gracias, gracias! 💜',
      'rv.6': 'La consulta fue agradable y divertida; Silvana fue minuciosa y atenta. ¡Recomiendo vivir esta experiencia con ella!',
      'rv.7': 'Me ayudó a entender no solo lo que me quedaba mejor, sino también a ganar seguridad para comprar de forma consciente… una gran ayuda para personas un poco “indecisas” como yo ☺️',
      'rv.8': 'Cada pregunta, duda o incertidumbre se plantea sin sentirte nunca juzgada. Es como si te cosiera a medida lo que va contigo como persona, para que en tu próxima salida de compras vayas sobre seguro.',
      'rv.9': 'Con Silvana hicimos un recorrido precioso sobre mi imagen. Competente y empática, su pasión es arrolladora. Siento mi armario cada vez más mío y, al mirarme al espejo, ¡me veo cada vez más guapa!',
      'rv.10': 'No se limitó a darme nociones teóricas: se aseguró de que las entendiera del todo, mostrándome también en la práctica cómo aplicar sus consejos. Me hizo sentir acompañada y nunca sola en el proceso.',
      'rv.11': 'Como nunca había hecho una sesión de armocromía, sin maquillaje y con el pelo cubierto, era fácil desanimarse. Pero Silvana fue genial ayudándome a descubrir los colores y las formas que me favorecen, haciéndome sentir tranquila. ¡Súper competente, simpática y, sobre todo, empática!',
      'rv.12': 'Hice la consulta de armocromía, facial y body shape: fue atenta y meticulosa, y me transmitió seguridad y pasión. Es la persona indicada para abrirte la puerta a este mundo infinito. ¡Gracias, Silvana!',
      'cont.tag': 'Contacto',
      'cont.h2': 'Reserva tu <span class="script">consulta</span>',
      'cont.p': 'Completa el formulario: se abrirá WhatsApp con tu mensaje ya escrito. ¡Te respondo lo antes posible!',
      'f.nome': 'Nombre', 'f.nomePh': 'Tu nombre', 'f.nomeErr': 'Escribe tu nombre, por favor.',
      'f.mod': 'Modalidad', 'f.o1': 'Presencial', 'f.o2': 'Online', 'f.o3': 'Todavía no lo sé',
      'f.int': 'Te interesa',
      'chip.armocromia': 'Armocromía', 'chip.armocromia.v': 'Armocromía',
      'chip.viso': 'Rostro', 'chip.viso.v': 'Análisis del rostro',
      'chip.corpo': 'Cuerpo', 'chip.corpo.v': 'Formas del cuerpo',
      'chip.accessori': 'Accesorios', 'chip.accessori.v': 'Accesorios',
      'chip.armadio': 'Armario &amp; compras', 'chip.armadio.v': 'Armario y personal shopper',
      'chip.percorso': 'Recorrido completo', 'chip.percorso.v': 'Recorrido completo',
      'f.msg': 'Cuéntame de ti', 'f.msgPh': '¿Qué te gustaría descubrir?',
      'f.send': 'Enviar por WhatsApp', 'f.fine': 'Se abrirá WhatsApp con el mensaje listo: solo tienes que pulsar enviar.',
      'wa.float': 'Escríbeme por WhatsApp',
      'wa.default': '¡Hola Silvana! Me gustaría recibir información sobre tus consultas.',
      'wa.hi': '¡Hola Silvana! Soy {n}.', 'wa.int': 'Me interesa: {s}.', 'wa.mod': 'Modalidad: {m}.',
      'foot.tag': 'Silvana Mascagni · Asesora de imagen &amp; personal shopper',
      'foot.nav': 'Enlaces del pie de página', 'foot.by': 'Sitio realizado por',
    },
  };

  const OG_LOCALE = { it: 'it_IT', en: 'en_GB', es: 'es_ES' };
  const root = document.documentElement;
  const BASE = DICT.it;
  let lang = 'it';

  // the Italian written in index.html becomes the base dictionary
  const snapshot = scope => {
    scope.querySelectorAll('[data-i18n]').forEach(el => { const k = el.dataset.i18n; if (!(k in BASE)) BASE[k] = el.innerHTML; });
    scope.querySelectorAll('[data-i18n-attr]').forEach(el => pairs(el).forEach(([a, k]) => { if (!(k in BASE)) BASE[k] = el.getAttribute(a) ?? ''; }));
  };
  const pairs = el => el.dataset.i18nAttr.split(';').map(p => p.split(':').map(s => s.trim()));

  const raw = (k, l = lang) => (DICT[l] && k in DICT[l]) ? DICT[l][k] : BASE[k];
  const t = (k, vars = {}) => {
    const v = raw(k);
    return typeof v === 'string' ? v.replace(/\{(\w+)\}/g, (_, n) => vars[n] ?? '') : v;
  };
  const decode = html => { const d = document.createElement('textarea'); d.innerHTML = html; return d.value; };

  // hero title: words rise one by one, the handwritten part writes itself
  const heroTitle = ([words, script]) =>
    words.map((w, i) => `<span class="w"><span style="--d:${300 + i * 80}">${w}</span></span>`).join(' ') + ` <span class="script">${script}</span>`;

  const translate = (scope = document) => {
    scope.querySelectorAll('[data-i18n]').forEach(el => {
      const v = t(el.dataset.i18n);
      if (v == null) return;
      const html = Array.isArray(v) ? heroTitle(v) : v;
      if (el.innerHTML !== html) el.innerHTML = html;
    });
    scope.querySelectorAll('[data-i18n-attr]').forEach(el => pairs(el).forEach(([a, k]) => {
      const v = t(k);
      if (v != null) el.setAttribute(a, decode(v));
    }));
  };

  const apply = l => {
    lang = l;
    root.lang = l;
    document.title = decode(t('meta.title'));
    const og = document.querySelector('meta[property="og:locale"]');
    if (og) og.content = OG_LOCALE[l];
    translate();
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: l } }));
  };

  const set = l => {
    if (!LANGS.includes(l) || l === lang) return;
    try { localStorage.setItem('lang', l); } catch (e) { /* storage not available */ }
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) { url.searchParams.set('lang', l); history.replaceState(null, '', url); }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !calm) {
      // the new language fades in over the old one
      document.startViewTransition(() => apply(l)).ready.then(() => {
        root.animate({ opacity: [0, 1], filter: ['blur(6px)', 'blur(0)'] },
          { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(() => {});
    } else apply(l);
  };

  // first choice: ?lang= in the link, then the last choice, then the browser language
  const initial = () => {
    const q = new URLSearchParams(location.search).get('lang');
    if (LANGS.includes(q)) return q;
    try { const s = localStorage.getItem('lang'); if (LANGS.includes(s)) return s; } catch (e) { /* storage not available */ }
    for (const n of navigator.languages || [navigator.language || '']) {
      const c = n.slice(0, 2).toLowerCase();
      if (LANGS.includes(c)) return c;
    }
    return 'it';
  };

  snapshot(document);
  window.I18N = { t, translate, set, get lang() { return lang; } };
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => set(b.dataset.lang)));
  const first = initial();
  if (first !== 'it') apply(first); else root.lang = 'it';
})();
