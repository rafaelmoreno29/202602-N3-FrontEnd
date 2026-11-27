import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  constructor(private http: HttpClient) { }

  obterClientes() {
    return this.http.get(environment.urlApi + 'cliente');
  }
  obterClientePorId(id: number) {
    return this.http.get(environment.urlApi + 'cliente/' + id);
  }
  deletarCliente(id: number) {
    return this.http.delete(environment.urlApi + 'cliente/' + id);
  }
  inserirCliente(cliente: any) {
    return this.http.post(environment.urlApi + 'cliente', cliente);
  }
  editarCliente(cliente: any) {
    return this.http.put(environment.urlApi + 'cliente/' + cliente.id, cliente);
  }
}
