Explico paso a paso cómo implementé el componente PostFooterContainer, que es la parte inferior de cada post con los botones de interacción.

## Paso 1: Definir las Propiedades

Primero definí qué datos necesita recibir el componente:

typescript
type PostFooterProps = {
likeCount: string;
commentCount: string;
repostCount: string;
messageCount: string;
date: string;
};
Esto significa que cuando uso este componente, debo pasarle estos 5 datos.

## Paso 2: Estructura del Componente

El componente renderiza:

4 botones con sus contadores (like, comentar, compartir, enviar)

1 botón de guardar aparte

La fecha del post

```
const PostFooterContainer: React.FC<PostFooterProps> = (props: PostFooterProps) => {
const { likeCount, commentCount, repostCount, messageCount, date } = props;

return (
<View style={styles.fullContainer}>
{/_ Botones de interacción _/}
<View style={styles.container}>
<View style={styles.leftIcons}>
{/_ Cada botón con su número _/}
</View>
{/_ Botón de guardar _/}
<FontAwesome name="bookmark" size={24} color="white" />
</View>
{/_ Fecha _/}
<Text style={styles.date}>{date}</Text>
</View>
);
};
```

## Paso 3: Estilos

Definí los estilos para que se vea como Instagram:

```
const styles = StyleSheet.create({
container: {
flexDirection: "row",
justifyContent: "space-between",
alignItems: "center",
backgroundColor: "#0b0e12",
padding: 8,
},
leftIcons: {
flexDirection: "row",
gap: 12,
alignItems: "center",
},
// ... más estilos
});`
```

## Paso 4: Uso del Componente

Finalmente, así es como uso este componente en el post:

```
<PostFooterContainer
  likeCount="62,K"
  commentCount="112"
  repostCount="9,3K"
  messageCount="3,1K"
  date="24 September, 2025"
/>
```
