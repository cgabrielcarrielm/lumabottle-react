# LumaBottle con React

Landing page creada con React.

```bash
npm install
npm run dev
```

`index.html` carga `src/main.jsx`, `main.jsx` monta `App.jsx` y `App.jsx`
organiza los componentes ubicados en `src/components`.

Los estilos se organizan en `src/styles`. `index.css` importa un archivo por
seccion y `base.css` contiene las variables del tema azul con superficies
plomas.

`ContactForm.jsx` reutiliza `FormField.jsx` para renderizar nombre, correo y
mensaje sin repetir la misma estructura.
