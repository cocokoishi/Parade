'use strict';
// Only in the locally packed screening copy. Decode in independent chunks
// so even a long projection stays below the browser's string size limit.
(() => {
  const chunks = [];
  for (const item of document.querySelectorAll('script[data-part]')) {
    const encoded = item.textContent;
    if (Uint8Array.fromBase64) {
      chunks.push(Uint8Array.fromBase64(encoded));
    } else {
      const part = atob(encoded);
      const data = new Uint8Array(part.length);
      for (let i=0;i<part.length;i++) data[i] = part.charCodeAt(i);
      chunks.push(data);
    }
    item.remove();
  }
  const film = new Blob(chunks,{type:'video/mp4'});
  const element = document.getElementById('soundtrack');
  const url = URL.createObjectURL(film);
  element.src = url;
  element.addEventListener('loadstart',()=>{
    if (element.src!==url) URL.revokeObjectURL(url);
  });
})();
