export const site = {
  name: 'Iuvene',
  fullName: 'Clínica Iuvene Mazatlán',
  tagline: 'Medicina estética en Mazatlán',
  url: 'https://www.iuvene.mx',
  description:
    'Clínica de medicina estética en Palos Prietos, Mazatlán. Rejuvenecimiento facial sin cirugía, armonización natural y cuidado avanzado de la piel con la Dra. Mildred Sánchez. Valoración $500 MXN abonable.',
  doctor: 'Dra. Mildred Sánchez',
  phone: '669 276 1466',
  phoneIntl: '+52 669 276 1466',
  tel: 'tel:+526692761466',
  whatsapp:
    'https://api.whatsapp.com/send?phone=526692761466&text=Hola%2C%20quisiera%20agendar%20una%20valoraci%C3%B3n%20en%20Iuvene.',
  waFor: (t: string) =>
    `https://api.whatsapp.com/send?phone=526692761466&text=${encodeURIComponent(`Hola, quisiera información sobre ${t} en Iuvene.`)}`,
  address: {
    street: 'Dr. Rafael Domínguez 406',
    colony: 'Col. Palos Prietos',
    zip: '82010',
    city: 'Mazatlán',
    state: 'Sinaloa',
  },
  mapsUrl: 'https://maps.app.goo.gl/6cbPhVu8xTuKvX6Q6',
  mapsEmbed:
    'https://www.google.com/maps?q=Dr.+Rafael+Dom%C3%ADnguez+406,+Palos+Prietos,+82010+Mazatl%C3%A1n,+Sin.&output=embed',
  hours: [
    { days: 'Lunes a viernes', time: '10:00 – 18:00' },
    { days: 'Sábado', time: '10:00 – 14:00' },
  ],
  hoursNote: 'Atención solo con cita',
  valoracion: 500,
  social: {
    instagram: 'https://www.instagram.com/iuvenemzt/',
    facebook: 'https://www.facebook.com/iuvenemzt',
    doctorInstagram: 'https://www.instagram.com/dra.mildredsan/',
    doctorFacebook: 'https://www.facebook.com/dra.mildredsan',
  },
  // Imágenes servidas desde el sitio actual (sustituir por copias locales en /public al publicar)
  img: {
    logo: 'https://www.iuvene.mx/wp-content/uploads/2020/12/cropped-logo-home-blanco.png',
    favicon: 'https://www.iuvene.mx/wp-content/uploads/2020/12/cropped-iuvene-favicon-270x270.png',
    hero: 'https://www.iuvene.mx/wp-content/uploads/2026/11/iuvene-mildred-hero-mob.webp',
    fachada: 'https://www.iuvene.mx/wp-content/uploads/2026/11/iuvene-fachada-800.webp',
    fachadaGrande: 'https://www.iuvene.mx/wp-content/uploads/2024/10/fachada-iuvene-web.jpg',
    rejuvenecimiento: 'https://www.iuvene.mx/wp-content/uploads/2026/11/card-rejuvenecimiento.webp',
    armonizacion: 'https://www.iuvene.mx/wp-content/uploads/2026/11/card-armonizacion.webp',
    cuidadoPiel: 'https://www.iuvene.mx/wp-content/uploads/2026/11/card-cuidado-piel.webp',
    testimonioMaryel: 'https://www.iuvene.mx/wp-content/uploads/2026/11/testimonio-maryel-pro-640.webp',
    testimonioJany: 'https://www.iuvene.mx/wp-content/uploads/2026/11/testimonio-jany-pro-640.webp',
    botox: 'https://www.iuvene.mx/wp-content/uploads/2021/02/botox.jpg',
  },
  disclaimer:
    'Todo procedimiento requiere valoración médica previa. Los resultados varían según la persona. La información de este sitio es orientativa y no sustituye una consulta médica.',
};

export const nav = [
  { href: '/tratamientos/', label: 'Tratamientos' },
  { href: '/rejuvenecimiento-con-toxina-botulinica/', label: 'Toxina botulínica' },
  { href: '/testimonios/', label: 'Testimonios' },
  { href: '/blog/', label: 'Blog' },
  { href: '/nosotros/', label: 'Nosotros' },
  { href: '/contacto/', label: 'Contacto' },
];

export const testimonials = [
  {
    name: 'Maryel Rochin',
    duration: '1:55',
    img: site.img.testimonioMaryel,
    text: 'Comparte su experiencia con la atención médica personalizada y los resultados naturales de la clínica.',
  },
  {
    name: 'Jany Rochin',
    duration: '2:06',
    img: site.img.testimonioJany,
    text: 'Cuenta su visita, el trato cercano del equipo médico y el cuidado de su piel.',
  },
];

export const values = ['Respeto', 'Profesionalismo', 'Honestidad', 'Lealtad', 'Integridad', 'Excelencia'];

export const about = {
  calidad:
    'Ofrecer atención integral y especializada en medicina estética, con personal profesional y tecnología de punta, para satisfacer las necesidades de pacientes, usuarios y socios en un ambiente cómodo, seguro y de mejora continua.',
  mision:
    'Somos un equipo de profesionales de ciencias de la salud que busca el bienestar y la seguridad de sus pacientes en un entorno confiable y cordial. Ofrecemos atención integral en medicina estética, con sentido humano, de forma personalizada, de alta calidad y a precio justo, para superar las expectativas de cada paciente.',
  vision:
    'Ser una clínica líder en medicina estética, con servicios especializados, instalaciones de primera calidad y personal altamente capacitado, ofreciendo tratamientos integrales con sentido humano y a precio justo.',
  filosofia:
    'Nuestra norma de actuación es la responsabilidad, la integridad, el profesionalismo y la calidez. Buscamos generar confianza y certeza en nuestros pacientes, cumpliendo los requisitos legales y normativos de la comunidad profesional.',
};
