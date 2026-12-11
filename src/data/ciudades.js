// ─────────────────────────────────────────────
//  PÁGINAS POR CIUDAD  (/decoradora/<slug>/)
//  Cada ciudad genera su propia página para aparecer
//  en búsquedas como "decoradora en Sabadell".
//  - intro: texto propio de esa ciudad (que no se repita entre páginas).
//  - cerca: municipios cercanos donde también trabajas.
//  - foto: una foto de tus proyectos (de public/proyectos/).
// ─────────────────────────────────────────────
export const ciudades = [
  {
    slug: 'barcelona',
    nombre: 'Barcelona',
    comarca: 'Barcelonès',
    intro: 'Pisos del Eixample con techos altos y molduras, áticos con terraza en Gràcia o viviendas nuevas en el Poblenou: en Barcelona cada casa tiene su carácter, y la decoración tiene que respetarlo. Te ayudo a sacarle partido sin obras, con textiles, luz y piezas elegidas con criterio.',
    cerca: ['Eixample', 'Gràcia', 'Sant Gervasi', 'Les Corts', 'Sarrià', 'Poblenou', "L'Hospitalet de Llobregat", 'Esplugues de Llobregat'],
    foto: '/proyectos/vp/vp-05.webp',
  },
  {
    slug: 'sabadell',
    nombre: 'Sabadell',
    comarca: 'Vallès Occidental',
    intro: 'Sabadell tiene una larga historia textil, y el textil es justo mi punto de partida: quince años en el sector antes de dedicarme a la decoración. Si vives en Sabadell o alrededores, puedo ir a tu casa, acompañarte de compras o encargarme de todo.',
    cerca: ['Barberà del Vallès', 'Badia del Vallès', 'Sant Quirze del Vallès', 'Castellar del Vallès', 'Polinyà', 'Santa Perpètua de Mogoda'],
    foto: '/proyectos/ev/ev-04.webp',
  },
  {
    slug: 'terrassa',
    nombre: 'Terrassa',
    comarca: 'Vallès Occidental',
    intro: 'De un piso en el centro de Terrassa a una casa en las afueras, te ayudo a que tu hogar se vea coherente y acogedor sin hacer obras: color, textiles, iluminación y las piezas justas, aprovechando lo que ya tienes.',
    cerca: ['Matadepera', 'Viladecavalls', 'Rubí', 'Ullastrell', 'Vacarisses', 'Sant Quirze del Vallès'],
    foto: '/proyectos/va/va-02.webp',
  },
  {
    slug: 'sant-cugat',
    nombre: 'Sant Cugat del Vallès',
    comarca: 'Vallès Occidental',
    intro: 'En Sant Cugat abundan las casas con jardín y los pisos luminosos, espacios con mucho potencial que a veces se quedan a medio decorar. Te ayudo a terminarlos con una línea clara, sin obras y sin errores caros.',
    cerca: ['Valldoreix', 'La Floresta', 'Mira-sol', 'Bellaterra', 'Cerdanyola del Vallès', 'Rubí'],
    foto: '/proyectos/br/br-10.webp',
  },
  {
    slug: 'granollers',
    nombre: 'Granollers',
    comarca: 'Vallès Oriental',
    intro: 'Si vives en Granollers o en el Vallès Oriental, puedo visitarte en casa o acompañarte de compras. Partimos de cómo vives tu casa y de lo que ya tienes, y lo transformamos pieza a pieza, sin obras.',
    cerca: ['Les Franqueses del Vallès', 'Canovelles', 'La Garriga', 'Cardedeu', 'Mollet del Vallès', 'Sant Celoni'],
    foto: '/proyectos/pa/pa-10.webp',
  },
  {
    slug: 'mataro',
    nombre: 'Mataró',
    comarca: 'Maresme',
    intro: 'La luz del Maresme es un regalo para cualquier casa. En Mataró y alrededores te ayudo a aprovecharla con textiles naturales, colores que respiran y piezas con carácter, sin tocar una pared.',
    cerca: ['Argentona', 'Cabrera de Mar', 'Vilassar de Mar', 'Premià de Mar', 'El Masnou', 'Arenys de Mar'],
    foto: '/proyectos/vp/vp-08.webp',
  },
  {
    slug: 'badalona',
    nombre: 'Badalona',
    comarca: 'Barcelonès',
    intro: 'En Badalona, entre el mar y la montaña, te ayudo a que tu casa se parezca a ti: una paleta coherente, textiles bien elegidos e iluminación pensada para el día a día. Sin obras y con un presupuesto claro.',
    cerca: ['Sant Adrià de Besòs', 'Montgat', 'Tiana', 'Santa Coloma de Gramenet', 'Barcelona'],
    foto: '/proyectos/ev/ev-02.webp',
  },
  {
    slug: 'sitges',
    nombre: 'Sitges',
    comarca: 'Garraf',
    intro: 'Primeras residencias, segundas residencias o pisos para alquilar: en Sitges y el Garraf te ayudo a crear espacios luminosos y fáciles de vivir, con materiales naturales y sin obras.',
    cerca: ['Sant Pere de Ribes', 'Vilanova i la Geltrú', 'Castelldefels', 'Gavà', 'Cubelles'],
    foto: '/proyectos/ms/ms-02.webp',
  },
];
