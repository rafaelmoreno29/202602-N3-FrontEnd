import { Component, OnInit, TemplateRef } from '@angular/core';
import { ClienteService } from '../services/cliente-service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-cliente-api',
  standalone: false,
  templateUrl: './cliente-api.html',
  styleUrl: './cliente-api.css',
})
export class ClienteApi implements OnInit {
  clientes: any[] = [];
  cliente: any = {};

  constructor(private clienteService: ClienteService,
    private modalService: NgbModal,
    private spinner: NgxSpinnerService
  ) { }

  editar(cliente: any, content: TemplateRef<any>) {
    this.cliente = { ...cliente };
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
      (result) => {
        this.spinner.show(); // Show loading spinner
        this.clienteService.editarCliente(this.cliente).subscribe({
          next: () => {
            this.buscarClientes();
            console.log(`Editado com sucesso: ${result}`);
            this.spinner.hide();
          },
          error: (err: any) => {
            console.error('Erro ao editar cliente:', err);
            this.spinner.hide();
          }
        });

      },
      (reason) => {
        console.log(`Dismissed ${reason}`);
      },
    );
  }

  open(content: TemplateRef<any>) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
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
      },
    );
  }

  ngOnInit() {
    this.buscarClientes();
  }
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
}
