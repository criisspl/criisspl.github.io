/** Captura de la app; `src` es relativa a `public/` (sin la base). */
export interface Captura {
  src: string;
  alt: string;
}

/** Trozo de código real del proyecto, con lo que demuestra. */
export interface Fragmento {
  titulo: string;
  explicacion: string;
  /** Ruta del fichero en el repo de la app. */
  fichero: string;
  codigo: string;
}

/** Página de detalle de un proyecto: solo hechos del propio proyecto (sacados de su README). */
export interface CasoDeEstudio {
  problema: string;
  funciones: string[];
  decisiones: string[];
  codigo?: Fragmento[];
  captura?: Captura;
}

export interface Proyecto {
  /** Parte de la URL de su página: `projects/<slug>/`. */
  slug: string;
  nombre: string;
  descripcion: string;
  tecnologias: string[];
  /** Repo público, si lo hay; marcador TODO si aún no está. */
  enlace?: string;
  /** APK para Android; relativa a `public/` (sin la base). */
  apk?: string;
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
