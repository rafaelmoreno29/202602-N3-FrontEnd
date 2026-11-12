import { Component, OnInit } from '@angular/core';
import { ClienteService } from '../services/cliente-service';

@Component({
  selector: 'app-cliente-api',
  standalone: false,
  templateUrl: './cliente-api.html',
  styleUrl: './cliente-api.css',
})
export class ClienteApi implements OnInit {
  clientes: any[] = [];

  constructor(private clienteService: ClienteService) { }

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
