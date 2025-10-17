# Réplica Visual de Instagram

**Esta aplicación es una réplica visual de Instagram desarrollada con React Native y Expo.** Se trata de una implementación estática que reproduce fielmente la interfaz de usuario de Instagram, enfocándose en la apariencia visual y la estructura de componentes.

### **Autor:** [olisalesiano](https://github.com/olisalesiano)

## Objetivo del Proyecto

Desarrollar una réplica visual de la interfaz de Instagram utilizando React Native, implementando buenas prácticas de desarrollo como:

- Arquitectura basada en **Atomic Design**
- Uso correcto de **componentes y props**
- Implementación de **paleta de colores consistente**
- Integración de **iconografía con FontAwesome**
- **Documentación técnica completa**

---

## Resultado Obtenido

|                              **Captura Original de Instagram**                               |                             **Resultado de la Réplica**                              |
| :------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------: |
| <img src="./docs/data-images/original-Instagram.jpg" width="250px" alt="Instagram Original"> | <img src="./docs/data-images/final-Instagram.png" width="250px" alt="Réplica Final"> |

---

## Características Implementadas

### 1. Header de la Aplicación

- Flecha de navegación hacia atrás (visual)
- Título "Posts" centrado
- Fondo oscuro temático consistente con Instagram

### 2. Lista Scrolleable de Posts

Cada post contiene tres secciones principales:

#### **Cabecera del Post** (`PostHeaderContainer`)

- Imagen de perfil circular del usuario
- Nombre de usuario
- Icono musical con nombre de canción

#### **Imagen del Post** (`PostImageContainer`)

- Imagen principal responsive
- Adaptación automática al tamaño de pantalla

#### **Pie del Post** (`PostFooterContainer`)

**Sección de interacciones:**

- Corazón con contador de likes
- Comentario con contador
- Repost con contador
- Mensaje con contador
- Botón de guardar (bookmark) alineado a la derecha

**Información temporal:**

- Fecha de publicación en formato legible

---

## Documentación Técnica

Esta aplicación cuenta con documentación completa y detallada:

| Documento                     | Descripción                                                       | Enlace                              |
| ----------------------------- | ----------------------------------------------------------------- | ----------------------------------- |
| **Paleta de Colores**         | Colores extraídos y documentados con códigos hexadecimales        | [colors.md](docs/colors.md)         |
| **Estructura de Componentes** | Organización usando Atomic Design (Átomos, Moléculas, Organismos) | [components.md](docs/components.md) |
| **Implementación Detallada**  | Explicación paso a paso del desarrollo de componentes             | [implement.md](docs/implement.md)   |
| **Iconografía**               | Tabla completa de iconos con ejemplos de implementación           | [icons.md](docs/icons.md)           |

---

## Tecnologías Utilizadas

- **React Native** - Framework principal
- **Expo** - Plataforma de desarrollo
- **TypeScript** - Tipado estático
- **@expo/vector-icons** - Librería de iconos (FontAwesome)

---

## Conceptos Aplicados

- **Atomic Design**: Metodología para estructurar componentes
- **Props & Components**: Comunicación entre componentes
- **StyleSheet API**: Estilos de React Native
- **ScrollView**: Lista desplazable de contenido

---
