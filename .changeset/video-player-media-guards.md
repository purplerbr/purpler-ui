---
'@purplerbr/ui': patch
---

`VideoPlayer`: o `<video>` sai com `controlsList="nodownload nofullscreen noremoteplayback"`, `disablePictureInPicture` e `disableRemotePlayback`, e o menu de contexto do vídeo fica bloqueado. A única tela cheia é a do contêiner, que mantém o `overlay` (marca d'água) visível.
