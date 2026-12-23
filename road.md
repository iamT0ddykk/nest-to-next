### caminhada

aqui irei dizer todos os erros que vi e arrumei durante esse projeto
e tambem coisas que fiz
### 1

o patch coletava as informacoes que deveriam ser atualizadas porem nao salvava no banco de dados, arrumei isso dando um save(post).


### 2

npm i -D @types/multer

Mas o que é Multer?
O Multer é um middleware usado no Node.js para lidar com upload de arquivos.

Por exemplo, na sua API NestJS, você pode utilizá-lo para:
- Receber imagens de usuários.
- Fazer upload de fotos de perfil.
- Receber documentos.
- Processar arquivos enviados pelo frontend.


#### 3

npm i file-type