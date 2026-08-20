import http from 'node:http';

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {

  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Olá, Mundo!');
    return;
  }

  if (req.method === 'GET' && req.url === '/sobre') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Sobre</h1>');
    return;
  }

  if (req.method === 'GET' && req.url.startsWith('/saudacao/')) {
    const nome = req.url.split('/')[2];
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Olá, ${decodeURIComponent(nome)}!`);
    return;
  }

  if (req.method === 'POST' && req.url === '/echo') {
    let corpo = '';
    req.on('data', (parte) => {
      corpo += parte.toString();
    });
     req.on('end', () => {
      res.writeHead(200);
      res.end(corpo);
    });
      return;
    }

  if (req.method === 'PUT' && req.url.startsWith('/itens/')) {
    const id = req.url.split('/')[2];
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Item ${id} atualizado`);
    return;
  }

  if (req.method === 'DELETE' && req.url.startsWith('/itens/')) {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'PATCH' && req.url === '/config') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Configuração atualizada');
    return;
  }

  if (req.method === 'HEAD' && req.url === '/status') {
    res.writeHead(200, { 'X-Status': 'ok' });
    res.end();
    return;
  }

  if (req.method === 'GET' && req.url === '/agente') {
    const userAgent = (req.headers['user-agent'] || '').toLowerCase();
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    if (userAgent.includes('curl')) {
      res.end('Você é o cURL');
    } else if (userAgent.includes('chrome')) {
      res.end('Você é um navegador');
    } else {
      res.end('Agente desconhecido');
    }
    return;
  }

  if (req.method === 'GET' && req.url === '/secreto') {
    const senha = req.headers['x-senha'];
    if (senha === '1234') {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Acesso liberado');
    } else {
      res.writeHead(401, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Não autorizado');
    }
    return;
  }

  res.writeHead(404);
  res.end();
});

server.listen(PORT, () => console.log(`Servidor em http://localhost:${PORT}`));
