# Zona Protegida -- Modelo + Celular

Imagem original: **2560 x 1429 px** (`cena-dia.webp` / `cena-noite.webp`).

## Coordenadas (% da imagem)

| Borda   | Valor | Pixels (na imagem) | Calculo       |
|---------|------:|--------------------:|---------------|
| left    |  50 % |              1280px | 1280 / 2560   |
| top     |  15 % |               214px |  214 / 1429   |
| right   |  65 % |              1664px | 1664 / 2560   |
| bottom  |  55 % |               786px |  786 / 1429   |

## O que a zona cobre

- Rosto da modelo (centro aprox. 1420px, 280px)
- Maos + celular (retangulo ~1300-1550px em X, ~450-700px em Y)

## Regra

Nenhum dos elementos do hero abaixo pode intersectar esta zona em qualquer
viewport suportado (360px a 2560px de largura):

- `.par-wrap` (card principal)
- `.pin-video` (card 3D / video)
- `.notif-wrap` (wrapper da notificacao)
- `.notif` (balao da notificacao)

## Como converter para pixels do viewport

```js
function fotoRenderizada(viewportW, viewportH) {
  var cenaW = viewportW + 48, cenaH = viewportH + 48;
  var imgW = 2560, imgH = 1429, imgRatio = imgW / imgH;
  var escala, offX, offY;
  if (cenaW / cenaH > imgRatio) {
    escala = cenaW / imgW;
    offX = 0;
    offY = (cenaH - imgH * escala) * 0.5;
  } else {
    escala = cenaH / imgH;
    offX = (cenaW - imgW * escala) * 0.5;
    offY = 0;
  }
  var isMobile = viewportW <= 760;
  if (isMobile) {
    if (cenaW / cenaH > imgRatio) {
      offY = (cenaH - imgH * escala) * 0.20;
    } else {
      offX = (cenaW - imgW * escala) * 0.68;
    }
  }
  return { escala, offX: offX - 24, offY: offY - 24 };
}

function zonaProtegidaViewport(viewportW, viewportH) {
  var foto = fotoRenderizada(viewportW, viewportH);
  var imgW = 2560, imgH = 1429;
  return {
    left:   foto.offX + 0.50 * imgW * foto.escala,
    top:    foto.offY + 0.15 * imgH * foto.escala,
    right:  foto.offX + 0.65 * imgW * foto.escala,
    bottom: foto.offY + 0.55 * imgH * foto.escala,
  };
}
```
