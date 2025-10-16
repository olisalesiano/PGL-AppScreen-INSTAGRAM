# Implementación detallada iconos

### 1. Importar la Librería

En cada componente donde uses iconos, necesitas importar FontAwesome:

```
import { FontAwesome } from "@expo/vector-icons";
Nota: No necesitas instalar nada adicional, @expo/vector-icons ya viene con Expo.
```

### 2. Sintaxis Básica

La estructura básica para usar un icono es:

```
<FontAwesome
  name="nombre-del-icono"    // Qué icono quieres mostrar
  size={24}                   // Tamaño en píxeles
  color="white"               // Color del icono
/>
```

### 3. Implementación Real: Icono de Like

Vamos a ver cómo implementé el icono de "like" en PostFooterContainer.tsx:

```
<View style={styles.iconWithText}>
  <FontAwesome
    name="heart"      // Nombre del icono
    size={24}         // 24 píxeles de tamaño
    color="white"     // Color blanco
  />
  <Text style={styles.text}>{likeCount}</Text>
</View>
```
