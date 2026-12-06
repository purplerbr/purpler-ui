---
'@purplerbr/ui': patch
---

`VideoPlayer`: o `<video>` sai com `controlsList="nodownload nofullscreen noremoteplayback"`, `disablePictureInPicture` e `disableRemotePlayback`, e o menu de contexto do vídeo fica bloqueado. A única tela cheia é a do contêiner, que mantém o `overlay` (marca d'água) visível. O tipo de `onProgress` e `onEnded` deixa de herdar os eventos de mídia do `<section>`, que faziam o parâmetro de `onProgress` aceitar também um `SyntheticEvent`. O hls.js roda sem Worker em `blob:`, para a CSP da página não precisar de `worker-src`.
