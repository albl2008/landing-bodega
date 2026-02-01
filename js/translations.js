// Translation system for Familia Blanco Wines
const translations = {
  // Navigation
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
  'footer-copyright': { es: '© 2024 Familia Blanco Wines. Todos los derechos reservados.', en: '© 2024 Familia Blanco Wines. All rights reserved.' },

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
  'team-gabriel-l-role': { es: 'Producción y Comercio Internacional', en: 'Production and International Trade' },
  'value-tradicion': { es: 'Tradición', en: 'Tradition' },
  'value-compromiso': { es: 'Compromiso', en: 'Commitment' },
  'value-dedicacion': { es: 'Dedicación', en: 'Dedication' },
  'value-trabajo': { es: 'Trabajo en equipo', en: 'Teamwork' },
  'value-trayectoria': { es: 'Trayectoria', en: 'Track Record' },
  'value-honestidad': { es: 'Honestidad', en: 'Honesty' },
  'value-transparencia': { es: 'Transparencia', en: 'Transparency' },
  'value-responsabilidad': { es: 'Responsabilidad', en: 'Responsibility' },
  'value-etica': { es: 'Ética', en: 'Ethics' },
  'value-medioambiente': { es: 'Respeto por el medio ambiente', en: 'Environmental Respect' },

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
  'turismo-hero-title': { es: 'Experiencias', en: 'Experiences' },
  'turismo-hero-subtitle': { es: 'Descubrí el verdadero mundo del vino', en: 'Discover the true world of wine' },
  'turismo-intro-title': { es: 'Viví una experiencia única', en: 'Live a unique experience' },
  'turismo-intro-text': { es: 'Te invitamos a explorar nuestros viñedos, conocer el proceso de elaboración y degustar nuestros vinos en un entorno personalizado y acogedor.', en: 'We invite you to explore our vineyards, learn about the winemaking process and taste our wines in a personalized and welcoming environment.' },
  'turismo-owner-title': { es: 'Owner Session', en: 'Owner Session' },
  'turismo-owner-desc': { es: 'Visita guiada por los dueños con una conversación relajada sobre los vinos, la bodega y la herencia familiar.', en: 'Guided tour by the owners with a relaxed conversation about wines, the winery and family heritage.' },
  'turismo-duracion': { es: 'Duración:', en: 'Duration:' },
  'turismo-vinos': { es: 'Vinos:', en: 'Wines:' },
  'turismo-grupo': { es: 'Grupo:', en: 'Group:' },
  'turismo-incluye': { es: 'Incluye:', en: 'Includes:' },
  'turismo-horarios': { es: 'Horarios:', en: 'Schedule:' },
  'turismo-bebida': { es: 'Bebida:', en: 'Drink:' },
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
  'turismo-sincat-title': { es: 'Visita Sin Degustación', en: 'Visit Without Tasting' },
  'turismo-sincat-desc': { es: 'Recorrido por el viñedo, calicata y bodega sin degustación de vinos.', en: 'Tour of the vineyard, soil pit and winery without wine tasting.' },
  'turismo-sincat-duracion': { es: '1.5 horas', en: '1.5 hours' },
  'turismo-sincat-horarios': { es: 'Lun-Vie 9:30 | 11:30 | 15:00 / Sáb 9:30 | 11:30', en: 'Mon-Fri 9:30 | 11:30 | 15:00 / Sat 9:30 | 11:30' },
  'turismo-sincat-bebida': { es: '1 bebida sin alcohol', en: '1 non-alcoholic drink' },
  'turismo-sincat-incluye': { es: 'Quesos, frutos secos, postres', en: 'Cheeses, nuts, desserts' },
  'turismo-cta-title': { es: 'Reservá tu visita', en: 'Book your visit' },
  'turismo-cta-text': { es: 'Contactanos para coordinar tu experiencia en nuestra bodega.', en: 'Contact us to coordinate your experience at our winery.' },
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
  'fb-premium-text': { es: 'Línea ícono de la bodega y lleva el nombre de la familia. El primer vintage que lanzó la marca fue el 2013, conmemorando la inauguración de la bodega.', en: 'The winery\'s iconic line bearing the family name. The first vintage released was 2013, commemorating the winery\'s inauguration.' },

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

// Current language
let currentLang = localStorage.getItem('lang') || 'es';

// Apply translations
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[key] && translations[key][currentLang]) {
      el.textContent = translations[key][currentLang];
    }
  });

  // Update lang buttons
  document.querySelectorAll('.lang-switcher button').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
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
