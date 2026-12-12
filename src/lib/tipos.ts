/** Captura de la app; `src` es relativa a `public/` (sin la base). */
export interface Captura {
  src: string;
  alt: string;
}

/** Página de detalle de un proyecto: solo hechos del propio proyecto (sacados de su README). */
export interface CasoDeEstudio {
  problema: string;
  funciones: string[];
  decisiones: string[];
  captura?: Captura;
}

export interface Proyecto {
  /** Parte de la URL de su página: `projects/<slug>/`. */
  slug: string;
  nombre: string;
  descripcion: string;
  tecnologias: string[];
  /** Enlace público; marcador TODO si aún no hay uno. */
  enlace: string;
  /** Demo en vivo (https), si la hay; marcador TODO si aún no está publicada. */
  demo?: string;
  /** Si lo tiene, el proyecto tiene página propia. */
  caso?: CasoDeEstudio;
}

export interface Contacto {
  etiqueta: string;
  /** Texto visible (correo, usuario…); marcador TODO si falta. */
  valor: string;
  /** Prefijo del enlace (`mailto:`, `https://github.com/`…). */
  prefijo: string;
}

export interface Contenido {
  nombre: string;
  titular: string;
  sobreMi: string[];
  proyectos: Proyecto[];
  contactos: Contacto[];
}
