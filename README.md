# ProyectoFinal Arnaez

E-commerce de productos de padel desarrollado con React y Vite para la entrega final del curso.

## Funcionalidades

- Catalogo de productos con filtro por categorias.
- Vista de detalle para cada producto.
- Contador de unidades con validacion por stock.
- Carrito global administrado con Context.
- Pantalla de carrito con productos, cantidades, subtotales y total.
- Checkout con formulario de comprador.
- Generacion de orden de compra en Firestore.
- Mensajes de carga, carrito vacio, producto no encontrado y compra confirmada.

## Tecnologias

- React
- React Router
- Firebase / Firestore
- Vite
- CSS
- Lucide React

## Instalacion

```bash
npm install
npm run dev
```

Para generar la version de produccion:

```bash
npm run build
```

Para cargar los productos iniciales en Firestore:

```bash
npm run seed:products
```

## Variables de entorno

Crear un archivo `.env.local` en la raiz del proyecto usando como guia `.env.example`.

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Si las variables no estan cargadas, la app usa datos locales para poder probar la interfaz.

## Firestore

La app consulta la coleccion `products` y guarda las compras en la coleccion `orders`.

El comando `npm run seed:products` crea o actualiza automaticamente los documentos de `products` usando los IDs del catalogo.

Despues de cargar los productos, se recomienda dejar las reglas de Firestore asi:

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      allow read: if true;
      allow write: if false;
    }

    match /orders/{orderId} {
      allow create: if true;
      allow read: if true;
    }
  }
}
```

Cada documento de `products` debe tener estos campos:

```js
{
  name: 'Pala Babolat Technical Viper',
  category: 'palas',
  price: 265000,
  stock: 6,
  imageId: 'pala-babolat',
  description: 'Pala de potencia para jugadores ofensivos.'
}
```

Los `imageId` disponibles son:

- `pala-babolat`
- `pala-siux`
- `pala-wilson`
- `zapatillas-bullpadel`
- `zapatillas-adidas`
- `zapatillas-babolat`
- `pelotas-adidas-speed-rx`
- `pelotas-nox-pro-titanium`
- `pelotas-head`
- `paletero-adidas`
- `paletero-head`
- `paletero-wilson-rojo`

Al confirmar una compra se crea un documento en `orders` con:

- `buyer`
- `items`
- `total`
- `createdAt`

## Rutas

- `/`
- `/category/:categoryId`
- `/item/:itemId`
- `/cart`
- `/checkout`

## Entrega

Antes de entregar se verifico:

- `npm run seed:products`: productos cargados en Firestore.
- `npm run build`: compilacion de produccion sin errores.
- `.env.local` ignorado por Git para no subir credenciales al repositorio.

Si se realiza deploy en Vercel o Netlify, cargar las variables `VITE_FIREBASE_...` del archivo `.env.local` en la configuracion del proyecto.
