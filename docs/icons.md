# Iconografía Implementada

## Introducción

Este documento detalla todos los iconos utilizados en la aplicación, la librería de iconos empleada y ejemplos de implementación en código.

---

## Librería de Iconos Utilizada

**Nombre:** `@expo/vector-icons` (FontAwesome)  
**Versión:** Incluida por defecto en Expo  
**Documentación:** [Expo Icons](https://icons.expo.fyi/)  
**Familia de iconos:** FontAwesome 5

### ¿Por qué FontAwesome?

- Integración nativa con Expo (sin instalación adicional)
- Amplia variedad de iconos (más de 1,600 iconos)
- Soporte para diferentes tamaños y colores
- Excelente compatibilidad con React Native
- Iconos vectoriales (escalables sin pérdida de calidad)

---

## Tabla de Iconos Implementados

|  #  | **Nombre del Icono** | **Librería** | **Vista Previa** | **Ubicación**                     | **Código del Icono** |
| :-: | :------------------- | :----------: | :--------------: | :-------------------------------- | :------------------: |
|  1  | **Music Note**       | FontAwesome  |        🎵        | PostHeader - Indicador de canción |       `music`        |
|  2  | **Heart**            | FontAwesome  |        ❤️        | PostFooter - Botón de like        |       `heart`        |
|  3  | **Comment**          | FontAwesome  |        💬        | PostFooter - Botón de comentario  |      `comment`       |
|  4  | **Repost**           | FontAwesome  |        🔄        | PostFooter - Botón de repost      |      `retweet`       |
|  5  | **Message**          | FontAwesome  |        ✈️        | PostFooter - Botón de mensaje     |    `paper-plane`     |
|  6  | **Bookmark**         | FontAwesome  |        🔖        | PostFooter - Botón de guardar     |      `bookmark`      |

---

## Ejemplo de Implementación

```tsx
import { FontAwesome } from "@expo/vector-icons";
import { Text, View } from "react-native";

const ExampleFooter = () => (
  <View style={{ flexDirection: "row", alignItems: "center" }}>
    <FontAwesome name="heart" size={24} color="white" />
    <Text>120</Text>
    <FontAwesome name="comment" size={24} color="white" />
    <Text>15</Text>
  </View>
);
```
