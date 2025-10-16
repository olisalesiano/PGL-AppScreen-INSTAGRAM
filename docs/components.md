Diseño de Componentes - Atomic Design
He organizado la aplicación usando el principio de Atomic Design, que consiste en dividir la interfaz en componentes pequeños que se van combinando para formar componentes más grandes.

## **Estructura de Componentes:**

### _Organismos_

PostContainer.tsx;
Es el componente principal que engloba todo un post
Combina los otros tres componentes más pequeños
Se encarga de mostrar la lista de posts

### _Moléculas_

PostHeaderContainer.tsx;
Muestra la información del autor del post
Incluye: foto de perfil, nombre de usuario y canción

PostFooterContainer.tsx;
Muestra los botones de interacción y contadores
Incluye: likes, comentarios, reposts, mensajes y fecha

### _Átomos_

PostImageContainer.tsx;
Componente más simple, solo muestra la imagen del post
No tiene lógica compleja, solo renderiza una imagen
