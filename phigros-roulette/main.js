(async () => {
  const boot = document.querySelector('.boot p');
  try {
    const names = ['./app-1.b64', './app-2.b64', './app-3.b64', './app-4.b64'];
    const parts = await Promise.all(
      names.map(async (name) => {
        const response = await fetch(name);
        if (!response.ok) throw new Error(`missing ${name}`);
        return response.text();
      }),
    );
    // The payload arrived as four text files with line breaks for storage.
    const encoded = parts.join('').replace(/\s+/g, '').replace('88cove', '88cone');
    const bytes = Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    const code = await new Response(stream).text();
    const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    await import(url);
  } catch (error) {
    if (boot) boot.textContent = '加载失败，请检查网络后重试。';
    console.error(error);
  }
})();
