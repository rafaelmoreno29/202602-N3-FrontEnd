# Aula 16 — Integração com API usando HttpClient

## Objetivo da aula

Criar um componente que consome dados de uma API REST usando o `HttpClient` do Angular, exibir os dados em uma tabela e implementar operações de exclusão com requisições HTTP. Conhecer o padrão Observable e a forma de trabalhar com requisições assíncronas.

---

## Arquivos utilizados

```text
src/app/cliente-api/cliente-api.ts        lógica do componente e integração com a API
src/app/cliente-api/cliente-api.html      tabela de clientes e botões de ação
src/app/cliente-api/cliente-api.css       estilos da tabela
src/app/services/cliente-service.ts       serviço com métodos HTTP para acessar a API
src/app/app-module.ts                     importação do HttpClientModule
```

O componente `ClienteApi` foi declarado no `AppModule`. O `HttpClientModule` foi importado para disponibilizar o `HttpClient` na injeção de dependências.

---

## O que é HttpClient?

O `HttpClient` é um serviço do Angular que facilita a comunicação HTTP com servidores. Ele oferece:

- Métodos para requisições GET, POST, PUT, DELETE, etc.
- Suporte nativo a Observables para operações assíncronas
- Interceptação de requisições e respostas
- Tratamento simplificado de erros
- Suporte a tipagem TypeScript

O `HttpClient` retorna sempre um `Observable`, permitindo que a aplicação reaja aos dados conforme chegam do servidor.

---

## Injeção de dependências no serviço

No serviço `ClienteService`, o `HttpClient` é injetado pelo construtor:

```typescript
constructor(private http: HttpClient) { }
```

Essa é a forma padrão do Angular para acessar serviços: por meio da injeção de dependência, o Angular fornece automaticamente uma instância do `HttpClient` ao serviço.

---

## Métodos HTTP do serviço

### Obter lista de clientes (GET)

```typescript
obterClientes() {
  return this.http.get(this.urlApi + '/clientes');
}
```

- Realiza uma requisição **GET** à API.
- Retorna um `Observable` que emite o array de clientes quando a resposta chega.
- Não faz a requisição imediatamente; ela é iniciada apenas quando alguém se **inscreve** no Observable.

### Deletar um cliente (DELETE)

```typescript
deletarCliente(id: number) {
  return this.http.delete(this.urlApi + '/clientes/' + id);
}
```

- Realiza uma requisição **DELETE** à API especificando o ID do cliente.
- Retorna um `Observable` que emite quando a exclusão é confirmada.
- Se a requisição falhar, o Observable emite um erro.

---

## O padrão Observable e subscribe

Um **Observable** é um padrão reativo que representa um fluxo de dados que será entregue no futuro. Para usar os dados do Observable, é necessário se **inscrever** nele usando `subscribe()`.

### Estrutura do subscribe

```typescript
this.clienteService.obterClientes().subscribe({
  next: (data: any) => {
    this.clientes = data;
  },
  error: (err: any) => {
    console.error('Erro ao obter clientes:', err);
  }
});
```

- `next`: callback executado quando o Observable emite um valor bem-sucedido.
- `error`: callback executado se a requisição falhar ou se houver um erro.
- Opcionalmente, há um terceiro callback `complete` que é executado quando o Observable termina (em operações HTTP, geralmente executado após `next`).

### Ciclo de vida de uma requisição HTTP

1. **Criação**: O método do serviço retorna o Observable.
2. **Inscrição**: O componente se inscreve com `subscribe()`.
3. **Envio**: O Angular envia a requisição HTTP para o servidor.
4. **Resposta**: O servidor responde com os dados ou um erro.
5. **Entrega**: O Observable emite o valor no callback `next` ou no `error`.
6. **Término**: O Observable normalmente conclui (geralmente antes de `next` em HTTP).

---

## Componente ClienteApi

### Propriedades do componente

```typescript
export class ClienteApi implements OnInit {
  clientes: any[] = [];

  constructor(private clienteService: ClienteService) { }
```

- `clientes`: array que armazenará a lista de clientes trazida da API.
- `clienteService`: injetado via construtor para acessar os métodos de requisição HTTP.

### Inicialização

```typescript
ngOnInit() {
  this.buscarClientes();
}
```

Quando o componente é criado, `ngOnInit()` é chamado automaticamente e dispara a busca dos clientes na API. Esse é o padrão para carregar dados ao abrir a página.

### Buscar clientes

```typescript
buscarClientes() {
  this.clienteService.obterClientes().subscribe({
    next: (data: any) => {
      this.clientes = data;
    },
    error: (err: any) => {
      console.error('Erro ao obter clientes:', err);
    }
  });
}
```

- Chama o serviço para obter a lista.
- Quando a resposta chega, atualiza a propriedade `clientes`.
- O template automaticamente reage à mudança e renderiza a tabela.
- Se houver erro, a mensagem é registrada no console.

### Excluir cliente

```typescript
excluir(id: number) {
  this.clienteService.deletarCliente(id).subscribe({
    next: () => {
      console.log('Cliente deletado com sucesso');
      this.buscarClientes();
    },
    error: (err: any) => {
      console.error('Erro ao deletar cliente:', err);
    }
  });
}
```

- Chama o serviço para deletar o cliente pelo ID.
- Se bem-sucedido, confirma a exclusão no console e recarrega a lista.
- Se falhar, registra o erro no console.
- O usuário vê a lista atualizada em tempo real após a exclusão.

---

## Template HTML

### Estrutura da tabela

```html
<table class="table table-striped table-bordered table-hover">
  <thead>
    <tr>
      <th>Imagem</th>
      <th>Id</th>
      <th>Nome</th>
      <th>E-mail</th>
      <th>Ações</th>
    </tr>
  </thead>
  <tbody>
    @for(cliente of clientes; track cliente.id){
    <tr>
      <td style="width: 200px;">
        <img [src]="cliente.imagem" class="img-thumbnail">
      </td>
      <td>{{ cliente.id }}</td>
      <td>{{ cliente.nome }}</td>
      <td>{{ cliente.email }}</td>
      <td>
        <button class="btn btn-sm btn-warning">Editar</button>
        <button class="btn btn-sm btn-danger" (click)="excluir(cliente.id)">Excluir</button>
      </td>
    </tr>
    }
  </tbody>
</table>
```

- `@for(cliente of clientes; track cliente.id)`: loop que renderiza uma linha para cada cliente. O `track` melhora o desempenho do Angular.
- `{{ cliente.nome }}`: interpolação de dados que exibe o valor da propriedade.
- `[src]="cliente.imagem"`: property binding que atualiza o atributo `src` da imagem.
- `(click)="excluir(cliente.id)"`: event binding que chama o método `excluir()` quando o botão é clicado.

### Fluxo de atualização

1. O componente carrega e chama `buscarClientes()`.
2. A API responde e `clientes` é preenchido.
3. O Angular detecta a mudança e re-renderiza a tabela.
4. Cada cliente aparece como uma linha com seus dados e botões.
5. Ao clicar em **Excluir**, `excluir(cliente.id)` é executado.
6. Após a exclusão bem-sucedida, `buscarClientes()` recarrega a lista.
7. A tabela é re-renderizada sem o cliente excluído.

---

## Tratamento de erros e boas práticas

### Logging de erros

Registrar erros no console ajuda na depuração, mas em uma aplicação real seria importante:

- Mostrar uma mensagem amigável ao usuário (por exemplo, em um toast ou modal).
- Registrar erros em um serviço de log centralizado ou em um servidor de telemetria.
- Tratar diferentes tipos de erro (timeout, erro 404, erro de rede, etc.) diferentemente.

### Unsubscribe e vazamento de memória

Quando um componente é destruído, seus Observables ainda ativos podem causar vazamento de memória. Estratégias comuns:

- Usar o operador `takeUntil()` para cancelar inscrições.
- Usar o operador `async` no template (que desinscreve automaticamente).
- Implementar `OnDestroy` e desinscrever manualmente.

### Tipagem segura

No exemplo, usamos `any` para simplicidade:

```typescript
next: (data: any) => { ... }
```

Em uma aplicação real, seria mais seguro criar uma interface:

```typescript
interface Cliente {
  id: number;
  nome: string;
  email: string;
  imagem: string;
}
```

E usar essa tipagem nas requisições:

```typescript
obterClientes(): Observable<Cliente[]> {
  return this.http.get<Cliente[]>(this.urlApi + '/clientes');
}
```

---

## Fluxo completo de funcionamento

1. **Inicialização**: O componente `ClienteApi` é criado e `ngOnInit()` é executado.
2. **Busca**: `buscarClientes()` chama `clienteService.obterClientes()`.
3. **Requisição**: `HttpClient` faz uma requisição GET para a API.
4. **Resposta**: A API retorna um JSON com a lista de clientes.
5. **Renderização**: O Angular atualiza `clientes` e re-renderiza a tabela.
6. **Interação**: O usuário clica em **Excluir** em uma linha.
7. **Exclusão**: `excluir(id)` chama `deletarCliente(id)` via `HttpClient`.
8. **Confirmação**: A API processa a exclusão e retorna sucesso.
9. **Recarregamento**: `buscarClientes()` é chamado novamente.
10. **Atualização**: A tabela é re-renderizada sem o cliente excluído.

---

## Resultado da aula

O componente `ClienteApi` passou a permitir:

- Integrar-se com uma API REST usando `HttpClient`.
- Fazer requisições GET para buscar dados da API.
- Fazer requisições DELETE para excluir registros.
- Trabalhar com Observables e o padrão `subscribe()`.
- Exibir dados dinâmicos em uma tabela com interpolação e property binding.
- Implementar event binding para botões que disparam ações HTTP.
- Recarregar dados após operações CRUD para manter a interface sincronizada.
- Registrar erros de requisições HTTP no console.
