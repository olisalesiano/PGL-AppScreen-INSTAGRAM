# Estructura de Componentes - Atomic Design

## Introducción a Atomic Design

**Atomic Design** es una metodología creada por Brad Frost que organiza los componentes de una interfaz en una jerarquía inspirada en la química:

- **Átomos** → Elementos básicos e indivisibles
- **Moléculas** → Combinación de átomos
- **Organismos** → Combinación de moléculas y átomos

Esta estructura facilita la reutilización de código, el mantenimiento y la escalabilidad del proyecto.

---

## Arquitectura de Componentes

```
PostContainer (Organismo)
│
├── PostHeaderContainer (Molécula)
│   ├── Image (Átomo - Core)
│   ├── Text (Átomo - Core)
│   └── FontAwesome Icon (Átomo - Core)
│
├── PostImageContainer (Átomo propio)
│   └── Image (Átomo - Core)
│
└── PostFooterContainer (Molécula)
    ├── View (Átomo - Core)
    ├── FontAwesome Icons (Átomo - Core)
    └── Text (Átomo - Core)
```

---

## Átomos (Atoms)

### Componentes Core de React Native Utilizados

| Componente     | Descripción                   | Uso en el Proyecto                  |
| -------------- | ----------------------------- | ----------------------------------- |
| `<View>`       | Contenedor básico para layout | Estructura de todos los componentes |
| `<Text>`       | Elemento de texto             | Nombres, contadores, fechas         |
| `<Image>`      | Visualización de imágenes     | Fotos de perfil e imágenes de posts |
| `<ScrollView>` | Contenedor scrolleable        | Lista principal de posts            |

### Componente Propio: `PostImageContainer`

```typescript
// PostImageContainer.tsx
import { View, Image, StyleSheet, ImageSourcePropType } from "react-native";

type ImagePostProps = {
  postImageSource: ImageSourcePropType;
};

const PostImageContainer: React.FC<ImagePostProps> = (
  props: ImagePostProps
) => {
  const { postImageSource } = props;
  return (
    <View style={styles.imageContainer}>
      <Image source={postImageSource} style={styles.postImage} />
    </View>
  );
};
```

**Características:**

- Componente más simple de la aplicación
- Recibe una sola prop
- Renderiza únicamente la imagen del post
- Sin lógica compleja ni estado interno

---

## Moléculas (Molecules)

### 1. `PostHeaderContainer`

**Responsabilidad:** Mostrar información del autor del post.

**Componentes Core utilizados:**

- `<View>` - Contenedor principal
- `<Image>` - Foto de perfil circular
- `<Text>` - Nombre de usuario y canción
- `<FontAwesome>` - Icono musical

**Props recibidas:**

```typescript
type PostHeaderProps = {
  author: string;
  song: string;
  profilePictureImageSource: ImageSourcePropType;
};
```

---

### 2. `PostFooterContainer`

**Responsabilidad:** Mostrar botones de interacción y metadatos del post.

**Componentes Core utilizados:**

- `<View>` - Contenedores de layout
- `<FontAwesome>` - Iconos de interacción (5 iconos)
- `<Text>` - Contadores y fecha

**Props recibidas:**

```typescript
type PostFooterProps = {
  likeCount: string;
  commentCount: string;
  repostCount: string;
  messageCount: string;
  date: string;
};
```

---

## Organismos (Organisms)

### `PostContainer`

**Responsabilidad:** Componente principal que engloba un post completo.

**Componentes propios utilizados:**

- `PostHeaderContainer` (Molécula)
- `PostImageContainer` (Átomo)
- `PostFooterContainer` (Molécula)

**Componentes Core utilizados:**

- `<View>` - Contenedor principal del post
- `<ScrollView>` - Para hacer scrolleable la lista

**Props recibidas:**

```typescript
type PostItem = {
  id: number;
  author: string;
  song: string;
  profilePictureImageSource: ImageSourcePropType;
  postImageSource: ImageSourcePropType;
  likeCount: number;
  commentCount: number;
  repostCount: number;
  messageCount: number;
  date: string;
};
```

---
