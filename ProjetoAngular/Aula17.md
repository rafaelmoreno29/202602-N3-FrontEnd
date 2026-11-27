# Aula 17 - Operacoes CRUD com modal e spinner

## Objetivo da aula

Completar o consumo da API REST de clientes por meio das operacoes de cadastro e atualizacao. A interface passou a usar modais do ng-bootstrap para adicionar ou editar registros e um componente de carregamento do ngx-spinner durante as requisicoes.

---

## Arquivos utilizados

```text
src/app/cliente-api/cliente-api.ts        metodos de inclusao e edicao
src/app/cliente-api/cliente-api.html      modal e ligacao dos botoes
src/app/services/cliente-service.ts       metodos HTTP POST e PUT
src/app/app-module.ts                     configuracao do NgxSpinnerModule
src/app/app.html                          componente visual do spinner
angular.json                              importacao da animacao do spinner
package.json                              dependencia ngx-spinner
```

## Operacoes adicionadas ao ClienteService

O servico de clientes recebeu os metodos responsaveis por enviar dados para a API:

```typescript
inserirCliente(cliente: any) {
  return this.http.post(environment.urlApi + 'cliente', cliente);
}

editarCliente(cliente: any) {
  return this.http.put(
    environment.urlApi + 'cliente/' + cliente.id,
    cliente
  );
}
```

`inserirCliente()` utiliza o metodo HTTP **POST** para criar um novo cliente.

`editarCliente()` utiliza o metodo HTTP **PUT** para substituir os dados do cliente identificado pelo seu `id`.

Os dados sao enviados no formato JSON, que e convertido automaticamente pelo `HttpClient` do Angular.

---

## Modal de cadastro e edicao

No componente `ClienteApi`, foi criada uma propriedade para representar o cliente que esta sendo incluido ou editado:

```typescript
cliente: any = {};
```

O template passou a possuir um botao para adicionar:

```html
<button class="btn btn-primary" (click)="open(content)">
  Adicionar
</button>
```

Cada linha da tabela passou a usar o botao Editar:

```html
<button
  class="btn btn-sm btn-warning"
  (click)="editar(cliente, content)">
  Editar
</button>
```

O parametro `content` representa o template do modal definido no mesmo arquivo HTML.

### Template do modal

O modal contem campos para nome, e-mail e URL da imagem:

```html
<input [(ngModel)]="cliente.nome" name="nome" />
<input [(ngModel)]="cliente.email" name="email" />
<input [(ngModel)]="cliente.imagem" name="url" />
```

O `ngModel` faz o two-way data binding entre os campos do modal e a propriedade `cliente`.

Os dados sao enviados somente depois que o usuario clica no botao Salvar do modal.

---

## Inclusao de clientes

O metodo `open()` abre o modal para cadastro:

```typescript
open(content: TemplateRef<any>) {
  this.modalService.open(content, {
    ariaLabelledBy: 'modal-basic-title'
  }).result.then(
    (result) => {
      this.spinner.show();

      this.clienteService.inserirCliente(this.cliente).subscribe({
        next: () => {
          this.buscarClientes();
          console.log(`Inserido com sucesso: ${result}`);
          this.spinner.hide();
        },
        error: (err: any) => {
          console.error('Erro ao inserir cliente:', err);
          this.spinner.hide();
        }
      });
    },
    (reason) => {
      console.log(`Dismissed ${reason}`);
    }
  );
}
```

Fluxo de inclusao:

1. O botao Adicionar abre o modal.
2. O usuario preenche os dados.
3. O modal chama `modal.close()` ao clicar em Salvar.
4. A promesa `result` identifica que o modal foi confirmado.
5. O spinner e exibido.
6. O componente chama `inserirCliente()`.
7. A API recebe o cliente por POST.
8. Em caso de sucesso, a tabela e recarregada e o spinner e escondido.
9. Em caso de erro, o erro e registrado no console e o spinner e escondido.

Quando o modal for fechado sem salvar, o segundo callback da promesa sera executado.

---

## Edicao de clientes

Antes de abrir o modal, o metodo `editar()` cria uma copia do cliente selecionado:

```typescript
editar(cliente: any, content: TemplateRef<any>) {
  this.cliente = { ...cliente };
  // abre o modal
}
```

A copia evita que as alteracoes digitadas no modal modifiquem diretamente o objeto exibido na tabela antes que o usuario confirme a edicao.

Ao confirmar o modal, o componente chama `editarCliente()`:

```typescript
this.clienteService.editarCliente(this.cliente).subscribe({
  next: () => {
    this.buscarClientes();
    this.spinner.hide();
  },
  error: (err: any) => {
    console.error('Erro ao editar cliente:', err);
    this.spinner.hide();
  }
});
```

O metodo PUT recebe o endereco da API com o identificador do cliente e o objeto atualizado no corpo da requisicao.

---

## Exclusao de clientes

O botao Excluir continua presente na tabela e chama o metodo existente no componente:

```typescript
excluir(id: number) {
  this.clienteService.deletarCliente(id).subscribe({
    next: () => {
      this.buscarClientes();
    },
    error: (err: any) => {
      console.error('Erro ao deletar cliente:', err);
    }
  });
}
```

A exclusao usa DELETE e atualiza a lista chamando `buscarClientes()` apos o sucesso da requisicao.

---

## Modal com ng-bootstrap

Foi injetado o servico `NgbModal` no componente:

```typescript
constructor(
  private clienteService: ClienteService,
  private modalService: NgbModal,
  private spinner: NgxSpinnerService
) {}
```

O ng-bootstrap permite abrir o template `ng-template #content` como uma janela modal:

```typescript
this.modalService.open(content, {
  ariaLabelledBy: 'modal-basic-title'
});
```

O resultado do modal pode indicar que ele foi fechado ou descartado:

- `modal.close()` confirma a operacao e executa o callback principal da promesa `result`.
- `modal.dismiss()` cancela a operacao e executa o callback de rejeicao.

---

## Spinner de carregamento

Foi instalada a dependencia `ngx-spinner` e configurado o modulo no `AppModule`:

```typescript
import { NgxSpinnerModule } from 'ngx-spinner';

NgxSpinnerModule.forRoot({
  type: 'ball-scale-multiple'
})
```

O componente visual foi incluido no template principal da aplicacao:

```html
<ngx-spinner></ngx-spinner>
```

No Angular 20, `provideHttpClient()` continua configurado no `AppModule` para disponibilizar o `HttpClient` nos servicos.

A animacao foi registrada no `angular.json`:

```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css",
  "node_modules/ngx-spinner/animations/ball-scale-multiple.css"
]
```

### Uso do spinner

Nas operacoes de inserir e editar, o spinner e exibido antes da requisicao:

```typescript
this.spinner.show();
```

Ao receber a resposta com sucesso ou erro, o componente o esconde:

```typescript
this.spinner.hide();
```

O spinner melhora o retorno visual para o usuario enquanto a API processa os dados.

---

## Recarregamento dos dados

Depois de inserir, editar ou excluir um cliente, o componente chama:

```typescript
this.buscarClientes();
```

Esse metodo executa uma nova requisicao GET e atualiza a propriedade `clientes`:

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

Assim, a tabela continua sincronizada com os dados da API depois de cada operacao CRUD.

---

## Operacoes CRUD completas

Com esta aula, a tela de clientes passou a utilizar todas as operacoes principais:

| Operacao | Metodo HTTP | Objetivo |
|---|---|---|
| Buscar | GET | Obter todos os clientes ou um cliente por id |
| Inserir | POST | Criar um novo cliente |
| Editar | PUT | Atualizar um cliente existente |
| Excluir | DELETE | Remover um cliente pelo id |

---

## Fluxo completo da tela

1. O componente chama `buscarClientes()` ao ser inicializado.
2. Os clientes retornados pela API sao exibidos na tabela.
3. O usuario pode adicionar um cliente pelo botao Adicionar.
4. O modal recebe os dados e envia uma requisicao POST.
5. O usuario pode selecionar um registro pelo botao Editar.
6. Uma copia do cliente e carregada no modal.
7. A alteracao confirmada envia uma requisicao PUT.
8. O usuario pode remover um cliente pelo botao Excluir.
9. A requisicao DELETE remove o registro da API.
10. Cada operacao bem-sucedida recarrega a tabela.
11. O spinner informa visualmente quando o processo esta em andamento.

---

## Resultado da aula

Nesta aula, a tela de clientes passou a permitir:

- abrir um modal para adicionar clientes;
- vincular campos do modal as propriedades do componente;
- enviar novos dados para a API por POST;
- abrir um modal preenchido para editar clientes;
- criar uma copia do registro antes da edicao;
- atualizar dados existentes por PUT;
- manter a operacao DELETE integrada a tabela;
- recarregar automaticamente os dados apos mudancas;
- exibir e ocultar um spinner durante insercoes e edicoes;
- tratar sucesso e erro das requisicoes HTTP;
- configurar ng-bootstrap e ngx-spinner no modulo principal da aplicacao.
