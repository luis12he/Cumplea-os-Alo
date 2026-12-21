# Para Alondra, pequitas ♡

Página de cumpleaños en React + Vite con navegación por apartados, fotos, carta, ramo de rosas y música.

## Probar en tu laptop

```bash
npm install
npm run dev
```

## Publicar en GitHub Pages

1. Crea un repositorio público llamado exactamente `cumpleanos-alondra`.
2. Sube el contenido de esta carpeta al repositorio, incluida la carpeta oculta `.github`.
3. En GitHub abre Settings → Pages.
4. En Build and deployment selecciona **GitHub Actions**.
5. Abre la pestaña Actions y espera a que termine el flujo **Deploy to GitHub Pages**.
6. Tu sitio quedará en `https://TU-USUARIO.github.io/cumpleanos-alondra/`.

El proyecto ya está configurado para ese nombre de repositorio. Si cambias el nombre, actualiza `base` en `vite.config.js`.

## Archivos multimedia

- `public/fotos/`: cinco fotografías.
- `public/imagenes/ramo-rosas.png`: ramo de rosas.
- `public/audio/cancion-especial.mp3`: canción que compartiste.

La reproducción de música en móviles normalmente requiere que la persona pulse el botón de reproducir.

Regalo especial para Alondra ❤️