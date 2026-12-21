// Translation system for Familia Blanco Wines
const translations = {
  // Wine cards
  'note-familia-blanco-blend': { es: 'El Malbec lidera este corte con Bonarda, Cabernet Sauvignon y Cabernet Franc. Al abrirse, aparecen frutos negros, café y chocolate amargo.', en: 'Malbec leads this blend of Bonarda, Cabernet Sauvignon and Cabernet Franc. As it opens up, dark fruit, coffee and bittersweet chocolate emerge.' },
  'note-familia-blanco-sauvignon': { es: 'Flores y durazno blanco en nariz. Fermenta y se cría en barricas francesas, con un paso seco y fresco por boca.', en: 'Floral aromas mingle with white peach. Fermented and aged in French oak, it stays dry and fresh on the palate.' },
  'note-just-malbec': { es: 'Reúne uvas de nuestras tres fincas en un Malbec fresco y sedoso, sin paso por madera. Probalo con empanadas o asado.', en: 'Grapes from our three vineyards come together in this fresh, silky, unoaked Malbec. Try it with empanadas or grilled meats.' },
  'note-just-rose': { es: 'Un rosado de 60 % Pinot Noir y 40 % Malbec. Cosechamos las uvas a mano a 1.000 metros de altura en Alto Agrelo.', en: 'A rosé of 60% Pinot Noir and 40% Malbec, handpicked at 1,000 metres in Alto Agrelo.' },
  'note-just-white': { es: 'Sauvignon Blanc, Chardonnay y Torrontés se unen en este blanco de Alto Agrelo, fermentado en acero a 15 °C.', en: 'This white from Alto Agrelo brings together Sauvignon Blanc, Chardonnay and Torrontés, fermented in stainless steel at 15 °C.' },
  'note-just-bubble': { es: 'Este espumante rosado de Chardonnay y Pinot Noir descansa seis meses sobre sus lías. Servilo entre 6 y 8 °C.', en: 'This sparkling rosé of Chardonnay and Pinot Noir spends six months on the lees. Serve at 6–8 °C.' },
  'note-pampa-malbec': { es: 'Un Malbec de Ugarteche sin paso por madera. Combina frescura y buen volumen en boca con una textura sedosa.', en: 'An unoaked Malbec from Ugarteche with a fresh, generous palate and a silky texture.' },
  'note-pampa-malbec-reserva': { es: 'La cosecha temprana conserva la frescura de la ciruela y la violeta. Seis meses en roble francés suman notas tostadas y especiadas.', en: 'Early picking preserves fresh plum and violet notes. Six months in French oak add hints of toast and spice.' },
  'note-pampa-gran-reserva': { es: 'Seleccionamos uvas de dos parcelas de Ugarteche. Tras doce meses en roble francés, la cereza y la ciruela se combinan con vainilla y un toque ahumado.', en: 'We select grapes from two plots in Ugarteche. After twelve months in French oak, cherry and plum mingle with vanilla and a hint of smoke.' },
  'note-mairena-reserva-malbec': { es: 'Un Malbec con cuerpo y estructura. Pasa doce meses en roble francés y al menos un año en botella.', en: 'A full-bodied, structured Malbec aged for twelve months in French oak and at least a year in bottle.' },
  'note-mairena-reserva-bonarda': { es: 'Grosellas, cerezas y arándanos maduros acompañan sus taninos suaves. Va muy bien con pastas rellenas.', en: 'Ripe currants, cherries and blueberries meet soft tannins. A lovely match for stuffed pasta.' },
  'note-mairena-reserva-blend': { es: 'El Malbec aporta fruta roja madura y el Cabernet Franc, un toque de pimiento verde. La Bonarda redondea los taninos.', en: 'Malbec brings ripe red fruit and Cabernet Franc adds a hint of green pepper. Bonarda rounds out the tannins.' },
  'note-mairena-desafio-espumante': { es: 'La segunda fermentación ocurre en botella. Tras 28 meses sobre lías, los frutos rojos se combinan con notas de pan tostado.', en: 'The second fermentation takes place in the bottle. After 28 months on the lees, red fruit mingles with notes of toast.' },
  'note-mairena-desafio-tinto': { es: 'Una Bonarda de cosecha temprana, fresca y jugosa. La embotellamos sin filtrar y sin paso por madera.', en: 'A fresh, juicy Bonarda made from early-picked grapes. We bottle it unfiltered, without oak ageing.' },
  'note-mairena-desafio-sauvignon': { es: 'Aromas cítricos y de fruta fresca, con un toque de manteca en boca. Pasa ocho meses en barricas francesas de 600 litros.', en: 'Citrus and fresh fruit aromas give way to a buttery note on the palate. Aged for eight months in 600-litre French oak barrels.' },
  'note-mairena-ocasion-bonarda': { es: 'De un viñedo de más de 40 años nace esta Bonarda de taninos suaves, con notas de frutos rojos, vainilla y chocolate.', en: 'Vines over 40 years old give this Bonarda soft tannins and notes of red fruit, vanilla and chocolate.' },
  'note-mairena-ocasion-malbec': { es: 'Un Malbec de cosecha temprana de Finca Don Miguel. Se destacan la ciruela fresca, las violetas y un final largo.', en: 'An early-picked Malbec from Finca Don Miguel with notes of fresh plum and violets and a long finish.' },
  'note-mairena-ocasion-cabernet': { es: 'Frambuesas, frutos negros y pimientos asados en nariz. En boca tiene taninos firmes y un final largo con notas ahumadas.', en: 'Raspberry, dark fruit and roasted pepper aromas lead to firm tannins and a long, smoky finish.' },
  'note-mairena-ocasion-torrontes': { es: 'Un blanco muy aromático, elaborado sin madera. Su acidez natural le da frescura y un final persistente.', en: 'An intensely aromatic, unoaked white with lively natural acidity and a lingering finish.' },
  'note-mairena-ocasion-sauvignon': { es: 'El pomelo y las frutas tropicales se combinan con un toque herbal de ruda. De cuerpo medio y final largo.', en: 'Grapefruit and tropical fruit mingle with a subtle herbal note of rue. Medium-bodied with a long finish.' },
  'note-mairena-ocasion-espumante': { es: 'Un rosado de Chardonnay y Pinot Noir de Alto Agrelo. Sus burbujas nacen en una segunda fermentación en tanques de acero por el método Charmat.', en: 'A rosé of Chardonnay and Pinot Noir from Alto Agrelo. Its bubbles come from a second fermentation in stainless steel tanks using the Charmat method.' },

  // Navigation
  'pause-gallery': { es: 'Pausar carrusel', en: 'Pause slideshow' },
  'menu': { es: 'Menú', en: 'Menu' },
  'close-menu': { es: 'Cerrar menú', en: 'Close menu' },
  'next-line': { es: 'Siguiente colección', en: 'Next collection' },
  'prev': { es: 'Anterior', en: 'Previous' },
  'next': { es: 'Siguiente', en: 'Next' },
  'nav-home': { es: 'Home', en: 'Home' },
  'nav-nosotros': { es: 'Nosotros', en: 'About Us' },
  'nav-bodega': { es: 'Bodega', en: 'Winery' },
  'nav-vinedos': { es: 'Viñedos', en: 'Vineyards' },
  'nav-vinos': { es: 'Vinos', en: 'Wines' },
  'nav-turismo': { es: 'Turismo', en: 'Tourism' },
  'nav-tienda': { es: 'Tienda Online', en: 'Online Shop' },
  'nav-contacto': { es: 'Contacto', en: 'Contact' },

  // Homepage
  'hero-subtitle': { es: 'Desde 1989', en: 'Since 1989' },
  'hero-title': { es: 'Pasión por la tierra y el vino', en: 'Passion for the land and wine' },
  'hero-title-2': { es: 'Tradición e innovación', en: 'Where tradition meets innovation' },
  'hero-value-1': { es: 'Innovación y Tradición.', en: 'Innovation and Tradition.' },
  'hero-value-2': { es: 'Esfuerzo y Dedicación.', en: 'Effort and Dedication.' },
  'hero-value-3': { es: 'Paciencia y Calidad.', en: 'Patience and Quality.' },
  'wines-title': { es: 'Nuestros Vinos', en: 'Our Wines' },
  'wines-subtitle': { es: 'Descubrí nuestra selección de vinos de alta gama', en: 'Discover our selection of premium wines' },
  'wine-fb-desc': { es: 'Nuestra línea premium', en: 'Our premium line' },
  'wine-mairena-desc': { es: 'Elegancia y carácter', en: 'Elegance and character' },
  'wine-jp-desc': { es: 'Casual y moderno', en: 'Casual and modern' },
  'wine-pampa-desc': { es: 'Tradición argentina', en: 'Argentine tradition' },
  'about-title': { es: 'Conocenos', en: 'About Us' },
  'about-text-1': { es: 'Somos una bodega familiar ubicada en Alto Agrelo, Luján de Cuyo, en el corazón de la región vitivinícola de Mendoza, Argentina. Desde 1989, cultivamos nuestras viñas con pasión y dedicación, combinando tradición e innovación para crear vinos de excelencia.', en: 'We are a family winery located in Alto Agrelo, Luján de Cuyo, in the heart of the wine region of Mendoza, Argentina. Since 1989, we have cultivated our vineyards with passion and dedication, combining tradition and innovation to create wines of excellence.' },
  'about-text-2': { es: 'Nuestra filosofía se basa en el respeto por la tierra y el trabajo artesanal, buscando expresar en cada botella el terroir único de nuestra región.', en: 'Our philosophy is based on respect for the land and artisanal work, seeking to express in each bottle the unique terroir of our region.' },
  'about-btn': { es: 'Conocé nuestra historia', en: 'Discover our story' },
  'tourism-title': { es: 'Turismo', en: 'Tourism' },
  'tourism-text': { es: 'Viví una experiencia única en nuestra bodega. Te invitamos a recorrer nuestros viñedos, conocer el proceso de elaboración y degustar nuestros vinos.', en: 'Live a unique experience at our winery. We invite you to tour our vineyards, learn about the winemaking process, and taste our wines.' },
  'tourism-hours-title': { es: 'Horarios de visita', en: 'Visiting Hours' },
  'tourism-hours-1': { es: 'Lunes a Viernes: 9:30 | 11:30 | 15:00 hs', en: 'Monday to Friday: 9:30 | 11:30 | 15:00' },
  'tourism-hours-2': { es: 'Sábados: 9:30 | 11:30 hs', en: 'Saturdays: 9:30 | 11:30' },
  'tourism-btn': { es: 'Reservar visita', en: 'Book a visit' },

  // Footer
  'footer-ubicacion': { es: 'Ubicación', en: 'Location' },
  'footer-contacto': { es: 'Contacto', en: 'Contact' },
  'footer-turismo': { es: 'Turismo', en: 'Tourism' },
  'footer-seguinos': { es: 'Seguinos', en: 'Follow Us' },
  'footer-copyright': { es: '© 2027 Familia Blanco Wines. Todos los derechos reservados.', en: '© 2027 Familia Blanco Wines. All rights reserved.' },

  // Nosotros page
  'nosotros-hero-title': { es: 'Nosotros', en: 'About Us' },
  'nosotros-hero-subtitle': { es: 'Tres generaciones de pasión por la tierra y el vino', en: 'Three generations of passion for the land and wine' },
  'nosotros-historia-title': { es: 'Nuestra Historia', en: 'Our Story' },
  'nosotros-historia-text1': { es: 'Con la tradición arraigada en tres generaciones de agricultores españoles y con la visión de aportar a una vitivinicultura innovadora, nosotros Mónica y Gabriel, iniciamos en los años 80 el maravilloso camino de la labor de la tierra.', en: 'With tradition rooted in three generations of Spanish farmers and with the vision of contributing to innovative viticulture, we, Mónica and Gabriel, began in the 80s the wonderful path of working the land.' },
  'nosotros-historia-text2': { es: 'En 2005, junto a nuestros cinco hijos - Ivana, Rocío, Lucía, Gabriel y Álvaro - establecimos Bodega Familia Blanco, dedicada a la producción meticulosa y al control de calidad en cada etapa del proceso.', en: 'In 2005, together with our five children - Ivana, Rocío, Lucía, Gabriel and Álvaro - we established Bodega Familia Blanco, dedicated to meticulous production and quality control at every stage of the process.' },
  'nosotros-valores-title': { es: 'Nuestros Valores', en: 'Our Values' },
  'nosotros-valores-subtitle': { es: 'Los principios que guían nuestro trabajo día a día', en: 'The principles that guide our work every day' },
  'nosotros-proposito-title': { es: 'Nuestro Propósito', en: 'Our Purpose' },
  'nosotros-proposito-text': { es: 'Compartir al mundo la forma honesta y consciente con que trabajamos, ofreciendo experiencias únicas a través de productos singulares e innovadores.', en: 'Share with the world the honest and conscious way we work, offering unique experiences through singular and innovative products.' },
  'nosotros-equipo-title': { es: 'Nuestro Equipo', en: 'Our Team' },
  'nosotros-equipo-subtitle': { es: 'Las personas detrás de cada botella', en: 'The people behind every bottle' },
  'team-gabriel-role': { es: 'Fundador, Director General de Fincas', en: 'Founder, General Director of Estates' },
  'team-monica-role': { es: 'Fundadora, Directora General de Bodega', en: 'Founder, General Director of Winery' },
  'team-rocio-role': { es: 'Marketing y Finanzas', en: 'Marketing and Finance' },
  'team-lucia-role': { es: 'Coordinación, agenda y abastecimiento', en: 'Coordination, scheduling and procurement' },
  'team-gabriel-l-role': { es: 'Producción y Comercio Internacional', en: 'Production and International Trade' },
  'values-tierra': { es: 'La tierra', en: 'The land' },
  'values-tierra-text': { es: 'Nuestra tradición empieza en el viñedo. Cuidar el suelo y el agua es nuestra manera de trabajar con respeto por el medio ambiente.', en: 'Our tradition begins in the vineyard. We show our respect for the environment by caring for the soil and the water.' },
  'values-familia': { es: 'La familia', en: 'Family' },
  'values-familia-text': { es: 'Tres generaciones compartimos el trabajo de la bodega. Nuestra trayectoria se construye con dedicación, compromiso y trabajo en equipo.', en: 'Three generations share the work at our winery. Dedication, commitment and teamwork have shaped our history.' },
  'values-palabra': { es: 'La palabra', en: 'Our word' },
  'values-palabra-text': { es: 'Para nosotros, la ética se practica en lo cotidiano. Es hablar con honestidad y transparencia de cómo hacemos el vino y asumir la responsabilidad de cada decisión.', en: 'For us, ethics is an everyday practice. It means being honest and transparent about how we make our wine and taking responsibility for each decision.' },

  // Bodega page
  'bodega-hero-title': { es: 'La Bodega', en: 'The Winery' },
  'bodega-hero-subtitle': { es: 'Donde la tradición se encuentra con la innovación', en: 'Where tradition meets innovation' },
  'bodega-nuestra-title': { es: 'Nuestra Bodega', en: 'Our Winery' },
  'bodega-nuestra-text1': { es: 'Nuestra bodega se encuentra ubicada en Finca Don Gabriel en la zona de Los Cerrillos-Alto Agrelo, en Luján de Cuyo. Inaugurada en 2013, cuenta con una capacidad de producción de 262.000 litros anuales.', en: 'Our winery is located at Finca Don Gabriel in the Los Cerrillos-Alto Agrelo area, in Luján de Cuyo. Inaugurated in 2013, it has a production capacity of 262,000 liters per year.' },
  'bodega-nuestra-text2': { es: 'Utilizamos diversos recipientes de vinificación, incluyendo barricas de roble francés de primera calidad, que nos permiten desarrollar vinos de gran complejidad y elegancia.', en: 'We use various winemaking vessels, including premium French oak barrels, which allow us to develop wines of great complexity and elegance.' },
  'bodega-espumantes-title': { es: 'Sala de Espumantes', en: 'Sparkling Wine Room' },
  'bodega-espumantes-text1': { es: 'Contamos con una sala especialmente diseñada para la elaboración de espumantes mediante el método tradicional (champenoise).', en: 'We have a room specially designed for the production of sparkling wines using the traditional method (champenoise).' },
  'bodega-espumantes-text2': { es: 'En este espacio único, las botellas reposan por años esperando su punto exacto de degüelle, desarrollando las finas burbujas y los aromas complejos que caracterizan a nuestros espumantes de alta gama.', en: 'In this unique space, the bottles rest for years awaiting their exact disgorging point, developing the fine bubbles and complex aromas that characterize our high-end sparkling wines.' },
  'bodega-espumantes-btn': { es: 'Ver nuestros espumantes', en: 'See our sparkling wines' },
  'bodega-capacidad-title': { es: 'Capacidad de Producción', en: 'Production Capacity' },
  'bodega-capacidad-subtitle': { es: '262.000 litros anuales de vinos de alta calidad', en: '262,000 liters per year of high quality wines' },
  'bodega-tanques-title': { es: 'Tanques de Acero', en: 'Steel Tanks' },
  'bodega-tanques-text': { es: 'Fermentación controlada para preservar la frescura y los aromas varietales de cada uva.', en: 'Controlled fermentation to preserve the freshness and varietal aromas of each grape.' },
  'bodega-barricas-title': { es: 'Barricas de Roble', en: 'Oak Barrels' },
  'bodega-barricas-text': { es: 'Roble francés de primera calidad para el envejecimiento de nuestros vinos de reserva y gran reserva.', en: 'Premium French oak for aging our reserve and grand reserve wines.' },
  'bodega-cava-title': { es: 'Cava de Guarda', en: 'Aging Cellar' },
  'bodega-cava-text': { es: 'Condiciones óptimas de temperatura y humedad para el añejamiento en botella.', en: 'Optimal temperature and humidity conditions for bottle aging.' },

  // Viñedos page
  'vinedos-title': { es: 'Nuestros Viñedos', en: 'Our Vineyards' },
  'vinedos-quote': { es: '"Cava la tierra y hallarás un tesoro...Sólo que debes cavar con la Fe de un labriego" Kahlil Gibran', en: '"Dig the earth and you will find a treasure...But you must dig with the faith of a farmer" Kahlil Gibran' },
  'vinedos-intro-title': { es: 'Tres Fincas en Alto Agrelo', en: 'Three Estates in Alto Agrelo' },
  'vinedos-intro-text': { es: 'Poseemos 389 hectáreas totales, de las cuales 65 están cultivadas con viñedos. También producimos ajo, tomate, cebolla, zapallo, pimientos y semillas.', en: 'We own 389 total hectares, of which 65 are cultivated with vineyards. We also produce garlic, tomatoes, onions, squash, peppers, and seeds.' },
  'terroir-title': { es: 'Alto Agrelo', en: 'Alto Agrelo' },
  'terroir-text-1': { es: 'Nuestras fincas se encuentran en Alto Agrelo, una de las zonas vitivinícolas más prestigiosas de Mendoza, ubicada a aproximadamente 1.000 metros sobre el nivel del mar.', en: 'Our estates are located in Alto Agrelo, one of the most prestigious wine regions in Mendoza, located at approximately 1,000 meters above sea level.' },
  'terroir-text-2': { es: 'Esta altitud, combinada con suelos aluvionales y un clima seco con gran amplitud térmica, crea las condiciones ideales para el cultivo de uvas de alta calidad, especialmente Malbec.', en: 'This altitude, combined with alluvial soils and a dry climate with great thermal amplitude, creates ideal conditions for growing high-quality grapes, especially Malbec.' },
  'terroir-altitud': { es: 'Altitud: ~1.000 m.s.n.m.', en: 'Altitude: ~1,000 m.a.s.l.' },
  'terroir-clima': { es: 'Clima: Continental seco', en: 'Climate: Dry continental' },
  'terroir-precipitaciones': { es: 'Precipitaciones: 200mm anuales', en: 'Rainfall: 200mm annually' },
  'terroir-riego': { es: 'Riego: Sistema de goteo con agua de deshielo', en: 'Irrigation: Drip system with snowmelt water' },

  // Turismo page
  'turismo-blending-badge': { es: 'Creá tu propio vino', en: 'Create your own wine' },
  'turismo-owner-badge': { es: 'Visita con los dueños', en: 'Tour with the owners' },
  'turismo-bonarda-badge': { es: 'Una uva, cinco estilos', en: 'One grape, five styles' },
  'turismo-destacados-badge': { es: 'Del viñedo al maridaje', en: 'From vines to wine pairings' },
  'turismo-hero-title': { es: 'Experiencias', en: 'Experiences' },
  'turismo-hero-subtitle': { es: 'Descubrí el verdadero mundo del vino', en: 'Discover the true world of wine' },
  'turismo-intro-title': { es: 'Viví una experiencia única', en: 'Live a unique experience' },
  'turismo-intro-text': { es: 'Te invitamos a explorar nuestros viñedos, conocer el proceso de elaboración y degustar nuestros vinos en un entorno personalizado y acogedor.', en: 'We invite you to explore our vineyards, learn about the winemaking process and taste our wines in a personalized and welcoming environment.' },
  'turismo-location': { es: 'Alto Agrelo · Mendoza', en: 'Alto Agrelo · Mendoza' },
  'turismo-explore': { es: 'Conocé las experiencias ↓', en: 'Explore the experiences ↓' },
  'turismo-program-kicker': { es: 'El programa', en: 'The programme' },
  'turismo-program-text': { es: 'Elegí la forma de acercarte al vino que más se parezca a vos.', en: 'Choose the way of discovering wine that feels most like you.' },
  'turismo-owner-title': { es: 'Owner Session', en: 'Owner Session' },
  'turismo-owner-desc': { es: 'Visita guiada por los dueños con una conversación relajada sobre los vinos, la bodega y la herencia familiar.', en: 'Guided tour by the owners with a relaxed conversation about wines, the winery and family heritage.' },
  'turismo-duracion': { es: 'Duración:', en: 'Duration:' },
  'turismo-vinos': { es: 'Vinos:', en: 'Wines:' },
  'turismo-grupo': { es: 'Grupo:', en: 'Group:' },
  'turismo-incluye': { es: 'Incluye:', en: 'Includes:' },
  'turismo-horarios': { es: 'Horarios:', en: 'Schedule:' },
  'turismo-bebida': { es: 'Bebida:', en: 'Drink:' },
  'turismo-gastronomia': { es: 'Gastronomía:', en: 'Food:' },
  'turismo-destacado': { es: 'Destacado:', en: 'Highlight:' },
  'turismo-bebidas': { es: 'Bebidas:', en: 'Drinks:' },
  'turismo-juegos': { es: 'Juegos:', en: 'Games:' },
  'turismo-para-ninos': { es: 'Para niños:', en: 'For children:' },
  'turismo-para-adultos': { es: 'Para adultos:', en: 'For adults:' },
  'turismo-reservar': { es: 'Reservar', en: 'Book Now' },
  'turismo-owner-duracion': { es: '2 horas', en: '2 hours' },
  'turismo-owner-vinos': { es: '5 etiquetas incluyendo Ediciones Especiales y vinos de la Biblioteca Familiar', en: '5 labels including Special Editions and Family Library wines' },
  'turismo-owner-grupo': { es: 'Mínimo 4 personas', en: 'Minimum 4 people' },
  'turismo-owner-incluye': { es: 'Quesos, embutidos, frutos secos, petit fours', en: 'Cheeses, cold cuts, nuts, petit fours' },
  'turismo-bonarda-title': { es: 'Bonarda 360°', en: 'Bonarda 360°' },
  'turismo-bonarda-desc': { es: 'Degustación comparativa de la uva Bonarda en cinco estilos de producción diferentes.', en: 'Comparative tasting of Bonarda grape in five different production styles.' },
  'turismo-bonarda-duracion': { es: '1.5 horas', en: '1.5 hours' },
  'turismo-bonarda-horarios': { es: 'Lun-Vie 9:30 | 11:30 | 15:00', en: 'Mon-Fri 9:30 | 11:30 | 15:00' },
  'turismo-bonarda-vinos': { es: '5 variaciones de Bonarda', en: '5 Bonarda variations' },
  'turismo-bonarda-incluye': { es: 'Quesos, embutidos, frutos secos, petit fours', en: 'Cheeses, cold cuts, nuts, petit fours' },
  'turismo-destacados-title': { es: 'Los Destacados', en: 'The Highlights' },
  'turismo-destacados-desc': { es: 'Visita al viñedo y calicata, concluyendo con maridajes vino-comida que involucran todos los sentidos.', en: 'Visit to the vineyard and soil pit, concluding with wine-food pairings that engage all senses.' },
  'turismo-destacados-duracion': { es: '1.5 horas', en: '1.5 hours' },
  'turismo-destacados-horarios': { es: 'Lun-Vie 9:30 | 11:30 | 15:00 / Sáb 9:30 | 11:30', en: 'Mon-Fri 9:30 | 11:30 | 15:00 / Sat 9:30 | 11:30' },
  'turismo-destacados-vinos': { es: '5 etiquetas seleccionadas', en: '5 selected labels' },
  'turismo-destacados-incluye': { es: 'Quesos, frutos secos, postres', en: 'Cheeses, nuts, desserts' },
  'turismo-sinestesia-badge': { es: 'Experiencia inmersiva', en: 'Immersive experience' },
  'turismo-sinestesia-title': { es: 'Sinestesia', en: 'Synesthesia' },
  'turismo-sinestesia-desc': { es: 'Una experiencia de vanguardia basada en la neurociencia que desafía los sentidos, desde el suelo aluvional hasta una degustación maridada transformadora.', en: 'A cutting-edge neuroscience-based experience that challenges the senses, from alluvial soil to a transformative paired tasting.' },
  'turismo-sinestesia-incluye': { es: '6 vinos: copa de bienvenida, vino de barrica y vinos de biblioteca', en: '6 wines: a welcome glass, barrel wine and library wines' },
  'turismo-sinestesia-gastronomia': { es: 'Bocado de bienvenida y 4 pasos inspirados en las estaciones', en: 'Welcome bite and 4 courses inspired by the seasons' },
  'turismo-sinestesia-destacado': { es: 'Experiencia sonora inmersiva en audio 8D', en: 'Immersive 8D audio experience' },
  'turismo-sinestesia-duracion': { es: '2 horas', en: '2 hours' },
  'turismo-sinestesia-horarios': { es: 'Consultar disponibilidad · cupos limitados', en: 'Availability upon request · limited spaces' },
  'turismo-jugando-badge': { es: 'El vino de forma lúdica', en: 'Wine, playfully' },
  'turismo-jugando-title': { es: 'Jugando con los Blanco', en: 'Playing with the Blancos' },
  'turismo-jugando-desc': { es: 'Un tour para descubrir la vitivinicultura de forma lúdica, divertida y descontracturada, acompañado de tragos y comida.', en: 'A fun, relaxed tour to discover winemaking through games, drinks and food.' },
  'turismo-jugando-bebidas': { es: 'Tragos de autor BonardaBerry y FruBrut, y vinos Just Please', en: 'BonardaBerry and FruBrut signature cocktails, plus Just Please wines' },
  'turismo-jugando-gastronomia': { es: 'Mini choripán, empanada, picada, fiambre y trufas de chocolate', en: 'Mini choripán, empanada, cheese and cold-cut platter, and chocolate truffles' },
  'turismo-jugando-juegos': { es: 'Los ocho pasos, Vinorama y Los clásicos de siempre', en: 'The eight steps, Vinorama and timeless classics' },
  'turismo-jugando-horarios': { es: 'Viernes y sábados, 17:30 h', en: 'Fridays and Saturdays, 5:30 pm' },
  'turismo-jugando-grupo': { es: 'Actividad grupal · mínimo 6 personas · solo mayores de 18 años', en: 'Group activity · minimum 6 guests · adults only' },
  'turismo-mini-badge': { es: 'Para descubrir en familia', en: 'Discover as a family' },
  'turismo-mini-title': { es: 'Mini Exploradores', en: 'Mini Explorers' },
  'turismo-mini-desc': { es: 'Una visita pensada para explorar la naturaleza y el vino en familia, con actividades adaptadas para cada grupo y edad.', en: 'A visit designed to explore nature and wine as a family, with activities adapted to each group and age.' },
  'turismo-mini-ninos': { es: 'Búsqueda de tesoros, juego sensorial, arte y visita guiada', en: 'Treasure hunt, sensory game, art and guided visit' },
  'turismo-mini-adultos': { es: 'Visita y degustación de 5 vinos, aceite de oliva y gastronomía', en: 'Visit and tasting of 5 wines, olive oil and food pairings' },
  'turismo-mini-horarios': { es: 'Lunes a viernes, 14:00 h · sábados, 11:30 h', en: 'Monday to Friday, 2 pm · Saturdays, 11:30 am' },
  'turismo-mini-grupo': { es: 'Actividad grupal · mínimo 6 niños', en: 'Group activity · minimum 6 children' },
  'turismo-blending-title': { es: 'Blending Game', en: 'Blending Game' },
  'turismo-blending-desc': { es: 'Una actividad lúdica para degustar componentes, crear tu propio blend, diseñar su etiqueta y llevarte la botella creada.', en: 'A fun activity to taste components, create your own blend, design its label and take home the bottle you created.' },
  'turismo-blending-incluye': { es: 'Vino de bienvenida, 3 vinos reserva, ficha de degustación, etiqueta, botella y elementos de laboratorio', en: 'Welcome wine, 3 reserve wines, tasting sheet, label, bottle and laboratory materials' },
  'turismo-blending-gastronomia': { es: 'Quesos, charcuterie, frutos secos y petit four', en: 'Cheeses, charcuterie, nuts and petit fours' },
  'turismo-blending-duracion': { es: '2 horas', en: '2 hours' },
  'turismo-blending-horarios': { es: 'Lunes a sábados: 9:30, 11:30 y 14:00 h', en: 'Monday to Saturday: 9:30 am, 11:30 am and 2 pm' },
  'turismo-blending-grupo': { es: 'Actividad grupal · mínimo 6 personas', en: 'Group activity · minimum 6 guests' },
  'turismo-cta-title': { es: 'Reservá tu experiencia', en: 'Book your experience' },
  'turismo-cta-text': { es: 'Escribinos para consultar disponibilidad, promociones y coordinar tu visita.', en: 'Contact us to check availability, promotions and arrange your visit.' },
  'turismo-cta-btn': { es: 'Contactar por WhatsApp', en: 'Contact via WhatsApp' },

  // Contacto page
  'contacto-title': { es: 'Contacto', en: 'Contact' },
  'contacto-subtitle': { es: 'Estamos para ayudarte', en: 'We are here to help' },
  'contacto-form-title': { es: 'Envianos un mensaje', en: 'Send us a message' },
  'contacto-form-text': { es: 'Completá el formulario y nos pondremos en contacto a la brevedad.', en: 'Fill out the form and we will contact you shortly.' },
  'form-nombre': { es: 'Nombre', en: 'Name' },
  'form-email': { es: 'Email', en: 'Email' },
  'form-telefono': { es: 'Teléfono', en: 'Phone' },
  'form-asunto': { es: 'Asunto', en: 'Subject' },
  'form-mensaje': { es: 'Mensaje', en: 'Message' },
  'form-enviar': { es: 'Enviar mensaje', en: 'Send message' },
  'contacto-info-title': { es: 'Información de contacto', en: 'Contact Information' },
  'contacto-direccion': { es: 'Dirección', en: 'Address' },
  'contacto-horarios': { es: 'Horarios', en: 'Hours' },

  // Wine pages common
  'ficha-tecnica': { es: 'Ficha técnica', en: 'Technical sheet' },
  'ver-ficha': { es: 'Ver ficha técnica', en: 'View technical sheet' },
  'ficha-tecnica-pdf': { es: 'Ficha Técnica (PDF)', en: 'Technical Sheet (PDF)' },
  'btn-comprar': { es: 'Comprar', en: 'Buy Now' },

  // Familia Blanco page
  'fb-hero-subtitle': { es: 'Línea ícono de la bodega', en: 'The winery\'s iconic line' },
  'fb-premium-title': { es: 'Nuestra Línea Premium', en: 'Our Premium Line' },
  'fb-premium-text': { es: 'Nuestra línea ícono lleva el apellido de la familia y nació para celebrar la inauguración de la bodega.', en: 'Our signature collection bears our family name and was created to celebrate the opening of the winery.' },

  // Mairena page
  'mairena-hero-subtitle': { es: 'Elegancia y carácter en cada copa', en: 'Elegance and character in every glass' },
  'mairena-reserva-title': { es: 'Reserva', en: 'Reserve' },
  'mairena-reserva-text': { es: '3 Tintos tranquilos desarrollados para paladares exigentes y que gustan de vinos con estructura, cuerpo y complejidad. Crianza de 12 meses en roble francés con mínimo un año de guarda en botella.', en: '3 Still red wines developed for demanding palates who enjoy wines with structure, body and complexity. 12 months aging in French oak with minimum one year bottle aging.' },
  'mairena-desafio-title': { es: 'Desafío', en: 'Challenge' },
  'mairena-desafio-text': { es: 'Vinos que son en sí mismos un desafío para el winemaker en su proceso de cosecha y elaboración. Vinos experimentales que representan desafíos enológicos.', en: 'Wines that are themselves a challenge for the winemaker in their harvest and production process. Experimental wines representing winemaking challenges.' },
  'mairena-metodo': { es: 'Método Champenoise', en: 'Champenoise Method' },
  'mairena-tinto': { es: 'Tinto Natural', en: 'Natural Red' },
  'mairena-cosecha': { es: 'Cosecha temprana', en: 'Early harvest' },
  'mairena-crianza': { es: 'Con crianza en roble', en: 'Oak aged' },
  'mairena-ocasion-title': { es: 'Ocasión', en: 'Occasion' },
  'mairena-ocasion-text': { es: 'Tintos y blancos accesibles para celebraciones y reuniones. Los tintos tienen 6 meses de crianza en roble francés; los blancos enfatizan frescura y equilibrio.', en: 'Accessible reds and whites for celebrations and gatherings. Reds have 6 months aging in French oak; whites emphasize freshness and balance.' },

  // Just Please page
  'jp-hero-subtitle': { es: 'Una primera aproximación a los vinos argentinos', en: 'A first approach to Argentine wines' },
  'jp-disfrutar-title': { es: 'Vinos para Disfrutar', en: 'Wines to Enjoy' },
  'jp-disfrutar-text': { es: 'Línea de vinos desarrollada para el mercado internacional, y para todos aquellos consumidores que se inician en el mundo del vino o para los experimentados que solo quieren tomar un malbec, un blanco o un rosado que sea agradable y muy bebible.', en: 'Wine line developed for the international market, and for all consumers who are starting in the wine world or for the experienced who just want a pleasant and very drinkable malbec, white or rosé.' },

  // Pampa del Sebo page
  'pampa-hero-subtitle': { es: 'Tradición e historia argentina', en: 'Argentine tradition and history' },
  'pampa-historia-title': { es: 'Historia del Nombre', en: 'History of the Name' },
  'pampa-historia-text1': { es: 'Pampa del Sebo es una franja que se encuentra en el límite de Luján de Cuyo y Valle de Uco, donde antiguamente se ubicaba el sendero que conectaba estos dos pueblos.', en: 'Pampa del Sebo is a strip located at the border of Luján de Cuyo and Valle de Uco, where the trail connecting these two towns was once located.' },
  'pampa-historia-text2': { es: 'Era un punto estratégico donde las carretas quedaban atascadas después de las lluvias, siendo frecuentemente asaltadas. Este lugar fue crucial para el control de la columna del General San Martín durante la Campaña Libertadora de América del Sur.', en: 'It was a strategic point where carts got stuck after rains, being frequently raided. This place was crucial for controlling General San Martín\'s column during the Liberation Campaign of South America.' },
  'pampa-malbec-title': { es: 'Nuestros Malbec', en: 'Our Malbec' },
  'pampa-malbec-subtitle': { es: 'Tres expresiones de nuestra uva insignia', en: 'Three expressions of our flagship grape' },
};

const portugueseTranslations = {
  'note-familia-blanco-blend': 'O Malbec lidera este corte com Bonarda, Cabernet Sauvignon e Cabernet Franc. Na taça, surgem notas de frutas negras, café e chocolate amargo.',
  'note-familia-blanco-sauvignon': 'Flores e pêssego branco no aroma. Fermenta e amadurece em barricas francesas, com paladar seco e fresco.',
  'note-just-malbec': 'Uvas das nossas três propriedades dão origem a um Malbec fresco e sedoso, sem passagem por madeira. Experimente com empanadas ou churrasco.',
  'note-just-rose': 'Um rosé de 60% Pinot Noir e 40% Malbec, com uvas colhidas à mão a 1.000 metros de altitude em Alto Agrelo.',
  'note-just-white': 'Sauvignon Blanc, Chardonnay e Torrontés se unem neste branco de Alto Agrelo, fermentado em aço inox a 15 °C.',
  'note-just-bubble': 'Este espumante rosé de Chardonnay e Pinot Noir passa seis meses sobre as borras. Sirva entre 6 e 8 °C.',
  'note-pampa-malbec': 'Um Malbec de Ugarteche sem passagem por madeira. Combina frescor e bom volume em boca com textura sedosa.',
  'note-pampa-malbec-reserva': 'A colheita precoce preserva o frescor da ameixa e da violeta. Seis meses em carvalho francês acrescentam notas tostadas e de especiarias.',
  'note-pampa-gran-reserva': 'Selecionamos uvas de duas parcelas de Ugarteche. Após doze meses em carvalho francês, cereja e ameixa se combinam com baunilha e um toque defumado.',
  'note-mairena-reserva-malbec': 'Um Malbec encorpado e estruturado. Passa doze meses em carvalho francês e pelo menos um ano em garrafa.',
  'note-mairena-reserva-bonarda': 'Groselhas, cerejas e mirtilos maduros acompanham os taninos macios. Combina muito bem com massas recheadas.',
  'note-mairena-reserva-blend': 'O Malbec traz frutas vermelhas maduras e o Cabernet Franc, um toque de pimentão verde. A Bonarda suaviza os taninos.',
  'note-mairena-desafio-espumante': 'A segunda fermentação acontece na garrafa. Após 28 meses sobre as borras, frutas vermelhas se combinam com notas de pão torrado.',
  'note-mairena-desafio-tinto': 'Uma Bonarda de colheita precoce, fresca e suculenta. Engarrafamos sem filtrar e sem passagem por madeira.',
  'note-mairena-desafio-sauvignon': 'Aromas cítricos e de frutas frescas, com um toque amanteigado em boca. Passa oito meses em barricas francesas de 600 litros.',
  'note-mairena-ocasion-bonarda': 'De um vinhedo com mais de 40 anos nasce esta Bonarda de taninos macios, com notas de frutas vermelhas, baunilha e chocolate.',
  'note-mairena-ocasion-malbec': 'Um Malbec de colheita precoce da Finca Don Miguel. Destacam-se a ameixa fresca, as violetas e o final longo.',
  'note-mairena-ocasion-cabernet': 'Framboesas, frutas negras e pimentões assados no aroma. Em boca, tem taninos firmes e final longo com notas defumadas.',
  'note-mairena-ocasion-torrontes': 'Um branco muito aromático, sem passagem por madeira. A acidez natural traz frescor e um final persistente.',
  'note-mairena-ocasion-sauvignon': 'Toranja e frutas tropicais se combinam com um toque herbal de arruda. Tem corpo médio e final longo.',
  'note-mairena-ocasion-espumante': 'Um rosé de Chardonnay e Pinot Noir de Alto Agrelo. Suas borbulhas nascem na segunda fermentação em tanques de aço pelo método Charmat.',

  'team-lucia-role': 'Coordenação, gestão da agenda e suprimentos',
  'pause-gallery': 'Pausar apresentação',
  'turismo-blending-badge': 'Crie seu próprio vinho',
  'turismo-owner-badge': 'Visita com os proprietários',
  'turismo-bonarda-badge': 'Uma uva, cinco estilos',
  'turismo-destacados-badge': 'Do vinhedo à harmonização',
  'menu': 'Menu', 'close-menu': 'Fechar menu', 'next-line': 'Próxima coleção',
  'prev': 'Anterior', 'next': 'Próxima',
  'nav-home': 'Início', 'nav-nosotros': 'Sobre nós', 'nav-bodega': 'Vinícola', 'nav-vinedos': 'Vinhedos', 'nav-vinos': 'Vinhos', 'nav-turismo': 'Turismo', 'nav-tienda': 'Loja online', 'nav-contacto': 'Contato',
  'hero-subtitle': 'Desde 1989', 'hero-title': 'Paixão pela terra e pelo vinho', 'hero-title-2': 'Onde a tradição encontra a inovação', 'hero-value-1': 'Inovação e tradição.', 'hero-value-2': 'Esforço e dedicação.', 'hero-value-3': 'Paciência e qualidade.',
  'wines-title': 'Nossos vinhos', 'wines-subtitle': 'Conheça nossa seleção de vinhos premium', 'wine-fb-desc': 'Nossa linha premium', 'wine-mairena-desc': 'Elegância e personalidade', 'wine-jp-desc': 'Casual e moderno', 'wine-pampa-desc': 'Tradição argentina',
  'about-title': 'Conheça-nos', 'about-text-1': 'Somos uma vinícola familiar localizada em Alto Agrelo, Luján de Cuyo, no coração da região vitivinícola de Mendoza, Argentina. Desde 1989, cultivamos nossas vinhas com paixão e dedicação, combinando tradição e inovação para criar vinhos de excelência.', 'about-text-2': 'Nossa filosofia baseia-se no respeito pela terra e no trabalho artesanal, buscando expressar em cada garrafa o terroir único da nossa região.', 'about-btn': 'Conheça nossa história',
  'tourism-title': 'Turismo', 'tourism-text': 'Viva uma experiência única em nossa vinícola. Convidamos você a visitar nossos vinhedos, conhecer o processo de elaboração e degustar nossos vinhos.', 'tourism-hours-title': 'Horários de visita', 'tourism-hours-1': 'Segunda a sexta: 9:30 | 11:30 | 15:00', 'tourism-hours-2': 'Sábados: 9:30 | 11:30', 'tourism-btn': 'Reservar visita',
  'footer-ubicacion': 'Localização', 'footer-contacto': 'Contato', 'footer-turismo': 'Turismo', 'footer-seguinos': 'Siga-nos', 'footer-copyright': '© 2027 Familia Blanco Wines. Todos os direitos reservados.',
  'nosotros-hero-title': 'Sobre nós', 'nosotros-hero-subtitle': 'Três gerações de paixão pela terra e pelo vinho', 'nosotros-historia-title': 'Nossa história', 'nosotros-historia-text1': 'Com a tradição enraizada em três gerações de agricultores espanhóis e a visão de contribuir para uma vitivinicultura inovadora, nós, Mónica e Gabriel, começamos nos anos 80 o maravilhoso caminho do trabalho com a terra.', 'nosotros-historia-text2': 'Em 2005, junto com nossos cinco filhos — Ivana, Rocío, Lucía, Gabriel e Álvaro — fundamos a Bodega Familia Blanco, dedicada à produção meticulosa e ao controle de qualidade em cada etapa do processo.', 'nosotros-valores-title': 'Nossos valores', 'nosotros-valores-subtitle': 'Os princípios que guiam nosso trabalho todos os dias', 'nosotros-proposito-title': 'Nosso propósito', 'nosotros-proposito-text': 'Compartilhar com o mundo a forma honesta e consciente com que trabalhamos, oferecendo experiências únicas por meio de produtos singulares e inovadores.', 'nosotros-equipo-title': 'Nossa equipe', 'nosotros-equipo-subtitle': 'As pessoas por trás de cada garrafa',
  'team-gabriel-role': 'Fundador, Diretor-Geral das Fazendas', 'team-monica-role': 'Fundadora, Diretora-Geral da Vinícola', 'team-rocio-role': 'Marketing e Finanças', 'team-gabriel-l-role': 'Produção e Comércio Internacional',
  'values-tierra': 'A terra',
  'values-tierra-text': 'Nossa tradição começa no vinhedo. Cuidar do solo e da água é a nossa forma de trabalhar com respeito ao meio ambiente.',
  'values-familia': 'A família',
  'values-familia-text': 'Três gerações compartilham o trabalho na vinícola. Nossa trajetória é fruto de dedicação, compromisso e trabalho em equipe.',
  'values-palabra': 'A palavra',
  'values-palabra-text': 'Para nós, a ética se pratica no dia a dia. É falar com honestidade e transparência sobre como fazemos o vinho e assumir a responsabilidade por cada decisão.',
  'bodega-hero-title': 'A vinícola', 'bodega-hero-subtitle': 'Onde a tradição encontra a inovação', 'bodega-nuestra-title': 'Nossa vinícola', 'bodega-nuestra-text1': 'Nossa vinícola está localizada na Finca Don Gabriel, na região de Los Cerrillos–Alto Agrelo, em Luján de Cuyo. Inaugurada em 2013, possui capacidade de produção de 262.000 litros por ano.', 'bodega-nuestra-text2': 'Utilizamos diversos recipientes de vinificação, incluindo barricas de carvalho francês de primeira qualidade, que nos permitem desenvolver vinhos de grande complexidade e elegância.', 'bodega-espumantes-title': 'Sala de espumantes', 'bodega-espumantes-text1': 'Contamos com uma sala especialmente projetada para a elaboração de espumantes pelo método tradicional (champenoise).', 'bodega-espumantes-text2': 'Neste espaço único, as garrafas repousam por anos aguardando o momento ideal da degola, desenvolvendo as bolhas finas e os aromas complexos que caracterizam nossos espumantes premium.', 'bodega-espumantes-btn': 'Conheça nossos espumantes', 'bodega-capacidad-title': 'Capacidade de produção', 'bodega-capacidad-subtitle': '262.000 litros anuais de vinhos de alta qualidade', 'bodega-tanques-title': 'Tanques de aço', 'bodega-tanques-text': 'Fermentação controlada para preservar o frescor e os aromas varietais de cada uva.', 'bodega-barricas-title': 'Barricas de carvalho', 'bodega-barricas-text': 'Carvalho francês de primeira qualidade para o envelhecimento de nossos vinhos reserva e grande reserva.', 'bodega-cava-title': 'Adega de guarda', 'bodega-cava-text': 'Condições ideais de temperatura e umidade para o envelhecimento em garrafa.',
  'vinedos-title': 'Nossos vinhedos', 'vinedos-quote': '"Cave a terra e encontrará um tesouro... Só que deve cavar com a fé de um lavrador" Kahlil Gibran', 'vinedos-intro-title': 'Três fazendas em Alto Agrelo', 'vinedos-intro-text': 'Possuímos 389 hectares no total, dos quais 65 são cultivados com vinhedos. Também produzimos alho, tomate, cebola, abóbora, pimentões e sementes.', 'terroir-title': 'Alto Agrelo', 'terroir-text-1': 'Nossas fazendas ficam em Alto Agrelo, uma das regiões vitivinícolas mais prestigiadas de Mendoza, localizada a aproximadamente 1.000 metros acima do nível do mar.', 'terroir-text-2': 'Essa altitude, combinada com solos aluviais e clima seco com grande amplitude térmica, cria as condições ideais para o cultivo de uvas de alta qualidade, especialmente Malbec.', 'terroir-altitud': 'Altitude: ~1.000 m acima do nível do mar', 'terroir-clima': 'Clima: Continental seco', 'terroir-precipitaciones': 'Precipitação: 200 mm anuais', 'terroir-riego': 'Irrigação: Sistema de gotejamento com água do degelo',
  'turismo-hero-title': 'Experiências', 'turismo-hero-subtitle': 'Descubra o verdadeiro mundo do vinho', 'turismo-intro-title': 'Viva uma experiência única', 'turismo-intro-text': 'Convidamos você a explorar nossos vinhedos, conhecer o processo de elaboração e degustar nossos vinhos em um ambiente personalizado e acolhedor.', 'turismo-location': 'Alto Agrelo · Mendoza', 'turismo-explore': 'Conheça as experiências ↓', 'turismo-program-kicker': 'O programa', 'turismo-program-text': 'Escolha a forma de se aproximar do vinho que mais combina com você.', 'turismo-duracion': 'Duração:', 'turismo-vinos': 'Vinhos:', 'turismo-grupo': 'Grupo:', 'turismo-incluye': 'Inclui:', 'turismo-horarios': 'Horários:', 'turismo-bebida': 'Bebida:', 'turismo-gastronomia': 'Gastronomia:', 'turismo-destacado': 'Destaque:', 'turismo-bebidas': 'Bebidas:', 'turismo-juegos': 'Jogos:', 'turismo-para-ninos': 'Para crianças:', 'turismo-para-adultos': 'Para adultos:', 'turismo-reservar': 'Reservar',
  'turismo-sinestesia-badge': 'Experiência imersiva', 'turismo-sinestesia-title': 'Sinestesia', 'turismo-sinestesia-desc': 'Uma experiência de vanguarda baseada na neurociência que desafia os sentidos, desde o solo aluvial até uma degustação harmonizada transformadora.', 'turismo-sinestesia-incluye': '6 vinhos: taça de boas-vindas, vinho de barrica e vinhos da biblioteca', 'turismo-sinestesia-gastronomia': 'Petisco de boas-vindas e 4 etapas inspiradas nas estações', 'turismo-sinestesia-destacado': 'Experiência sonora imersiva em áudio 8D', 'turismo-sinestesia-duracion': '2 horas', 'turismo-sinestesia-horarios': 'Consulte disponibilidade · vagas limitadas',
  'turismo-jugando-badge': 'O vinho de forma lúdica', 'turismo-jugando-title': 'Brincando com os Blanco', 'turismo-jugando-desc': 'Um passeio para descobrir a vitivinicultura de forma lúdica, divertida e descontraída, acompanhado de drinques e comida.', 'turismo-jugando-bebidas': 'Drinques autorais BonardaBerry e FruBrut, e vinhos Just Please', 'turismo-jugando-gastronomia': 'Mini choripán, empanada, tábua de frios e trufas de chocolate', 'turismo-jugando-juegos': 'Os oito passos, Vinorama e os clássicos de sempre', 'turismo-jugando-horarios': 'Sextas e sábados, 17:30', 'turismo-jugando-grupo': 'Atividade em grupo · mínimo de 6 pessoas · somente maiores de 18 anos',
  'turismo-mini-badge': 'Para descobrir em família', 'turismo-mini-title': 'Mini Exploradores', 'turismo-mini-desc': 'Uma visita pensada para explorar a natureza e o vinho em família, com atividades adaptadas a cada grupo e idade.', 'turismo-mini-ninos': 'Caça ao tesouro, jogo sensorial, arte e visita guiada', 'turismo-mini-adultos': 'Visita e degustação de 5 vinhos, azeite de oliva e gastronomia', 'turismo-mini-horarios': 'Segunda a sexta, 14:00 · sábados, 11:30', 'turismo-mini-grupo': 'Atividade em grupo · mínimo de 6 crianças',
  'turismo-blending-title': 'Blending Game', 'turismo-blending-desc': 'Uma atividade lúdica para degustar componentes, criar seu próprio blend, desenhar o rótulo e levar a garrafa criada.', 'turismo-blending-incluye': 'Vinho de boas-vindas, 3 vinhos reserva, ficha de degustação, rótulo, garrafa e materiais de laboratório', 'turismo-blending-gastronomia': 'Queijos, charcutaria, frutas secas e petit four', 'turismo-blending-duracion': '2 horas', 'turismo-blending-horarios': 'Segunda a sábado: 9:30, 11:30 e 14:00', 'turismo-blending-grupo': 'Atividade em grupo · mínimo de 6 pessoas',
  'turismo-owner-title': 'Owner Session', 'turismo-owner-desc': 'Visita guiada pelos proprietários, com uma conversa descontraída sobre os vinhos, a vinícola e a herança familiar.', 'turismo-owner-duracion': '2 horas', 'turismo-owner-vinos': '5 rótulos, incluindo edições especiais e vinhos da Biblioteca da Família', 'turismo-owner-grupo': 'Mínimo de 4 pessoas', 'turismo-owner-incluye': 'Queijos, charcutaria, frutas secas e petit fours',
  'turismo-bonarda-title': 'Bonarda 360°', 'turismo-bonarda-desc': 'Degustação comparativa da uva Bonarda em cinco estilos diferentes de produção.', 'turismo-bonarda-duracion': '1,5 hora', 'turismo-bonarda-horarios': 'Segunda a sexta 9:30 | 11:30 | 15:00', 'turismo-bonarda-vinos': '5 variações de Bonarda', 'turismo-bonarda-incluye': 'Queijos, charcutaria, frutas secas e petit fours',
  'turismo-destacados-title': 'Os Destaques', 'turismo-destacados-desc': 'Visita ao vinhedo e à calicata, concluindo com harmonizações de vinho e comida que envolvem todos os sentidos.', 'turismo-destacados-duracion': '1,5 hora', 'turismo-destacados-horarios': 'Segunda a sexta 9:30 | 11:30 | 15:00 / sábado 9:30 | 11:30', 'turismo-destacados-vinos': '5 rótulos selecionados', 'turismo-destacados-incluye': 'Queijos, frutas secas e sobremesas', 'turismo-cta-title': 'Reserve sua experiência', 'turismo-cta-text': 'Escreva para consultar disponibilidade, promoções e organizar sua visita.', 'turismo-cta-btn': 'Falar pelo WhatsApp',
  'contacto-title': 'Contato', 'contacto-subtitle': 'Estamos aqui para ajudar', 'contacto-hero-title': 'Contato', 'contacto-hero-subtitle': 'Estamos aqui para ajudar', 'contacto-form-title': 'Envie uma mensagem', 'contacto-form-text': 'Preencha o formulário e entraremos em contato em breve.', 'form-nombre': 'Nome', 'form-apellido': 'Sobrenome', 'form-email': 'E-mail', 'form-telefono': 'Telefone', 'form-celular': 'Celular', 'form-asunto': 'Assunto', 'form-mensaje': 'Mensagem', 'form-enviar': 'Enviar mensagem', 'contacto-info-title': 'Informações de contato', 'contacto-direccion': 'Endereço', 'contacto-ubicacion': 'Localização', 'contacto-consultas': 'Consultas e reservas', 'contacto-redes': 'Redes sociais', 'contacto-horarios': 'Horários',
  'ficha-tecnica': 'Ficha técnica', 'ver-ficha': 'Ver ficha técnica', 'ficha-tecnica-pdf': 'Ficha técnica (PDF)', 'btn-comprar': 'Comprar',
  'fb-hero-subtitle': 'Linha ícone da vinícola', 'fb-premium-title': 'Nossa linha premium', 'fb-premium-text': 'Nossa linha ícone leva o sobrenome da família e nasceu para celebrar a inauguração da vinícola.',
  'mairena-hero-subtitle': 'Elegância e personalidade em cada taça', 'mairena-reserva-title': 'Reserva', 'mairena-reserva-text': '3 tintos tranquilos desenvolvidos para paladares exigentes que apreciam vinhos com estrutura, corpo e complexidade. Estágio de 12 meses em carvalho francês e mínimo de um ano de guarda em garrafa.', 'mairena-desafio-title': 'Desafio', 'mairena-desafio-text': 'Vinhos que são, em si mesmos, um desafio para o enólogo no processo de colheita e elaboração. Vinhos experimentais que representam desafios enológicos.', 'mairena-metodo': 'Método Champenoise', 'mairena-tinto': 'Tinto natural', 'mairena-cosecha': 'Colheita precoce', 'mairena-crianza': 'Com estágio em carvalho', 'mairena-ocasion-title': 'Ocasião', 'mairena-ocasion-text': 'Tintos e brancos acessíveis para celebrações e encontros. Os tintos têm 6 meses de estágio em carvalho francês; os brancos priorizam frescor e equilíbrio.',
  'jp-hero-subtitle': 'Uma primeira aproximação aos vinhos argentinos', 'jp-disfrutar-title': 'Vinhos para apreciar', 'jp-disfrutar-text': 'Linha de vinhos desenvolvida para o mercado internacional e para consumidores que estão começando no mundo do vinho, ou experientes que querem um malbec, branco ou rosé agradável e muito fácil de beber.',
  'pampa-hero-subtitle': 'Tradição e história argentina', 'pampa-historia-title': 'História do nome', 'pampa-historia-text1': 'Pampa del Sebo é uma faixa localizada no limite entre Luján de Cuyo e o Vale do Uco, onde antigamente ficava o caminho que conectava esses dois povoados.', 'pampa-historia-text2': 'Era um ponto estratégico onde as carroças ficavam atoladas após as chuvas e eram frequentemente assaltadas. Esse local foi crucial para o controle da coluna do General San Martín durante a Campanha Libertadora da América do Sul.', 'pampa-malbec-title': 'Nossos Malbecs', 'pampa-malbec-subtitle': 'Três expressões da nossa uva emblemática'
};

// Current language
let currentLang = localStorage.getItem('lang') || 'es';

// Apply translations
function applyTranslations() {
  document.querySelectorAll('[data-label]').forEach(button => {
    const key = button.dataset.label;
    button.setAttribute('aria-label', currentLang === 'pt' ? portugueseTranslations[key] : translations[key][currentLang]);
  });
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = currentLang === 'pt'
      ? portugueseTranslations[key]
      : translations[key]?.[currentLang];

    if (translation) {
      el.textContent = translation;
    }
  });

  // Update lang buttons
  document.querySelectorAll('.lang-switcher button').forEach(btn => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Update html lang attribute
  document.documentElement.lang = currentLang;
}

// Switch language
function switchLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  applyTranslations();
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
});
