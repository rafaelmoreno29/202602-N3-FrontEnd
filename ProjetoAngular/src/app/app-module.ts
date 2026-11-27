import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { NgbCarousel, NgbModule, NgbNav, NgbNavContent, NgbNavItem, NgbNavItemRole, NgbNavLinkBase, NgbNavLinkButton, NgbNavOutlet, NgbSlide } from '@ng-bootstrap/ng-bootstrap';
import { MenuSuperior } from './menu-superior/menu-superior';
import { Destaque } from './destaque/destaque';
import { Noticia } from './noticia/noticia';
import { Home } from './home/home';
import { Cliente } from './cliente/cliente';
import { PaginaNaoEncontrada } from './pagina-nao-encontrada/pagina-nao-encontrada';
import { Calculadora } from './calculadora/calculadora';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Desconto } from './desconto/desconto';
import { FormPai } from './form-pai/form-pai';
import { FormDriven } from './form-driven/form-driven';
import { FormReactive } from './form-reactive/form-reactive';
import { ClienteApi } from './cliente-api/cliente-api';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
import { NgxSpinnerModule } from 'ngx-spinner';

@NgModule({
  declarations: [
    App,
    MenuSuperior,
    Destaque,
    Noticia,
    Home,
    Cliente,
    PaginaNaoEncontrada,
    Calculadora,
    Desconto,
    FormPai,
    FormDriven,
    FormReactive,
    ClienteApi
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    NgbCarousel, NgbSlide,
    NgbNavContent, NgbNav, NgbNavItem, NgbNavItemRole,
    NgbNavLinkButton, NgbNavLinkBase, NgbNavOutlet,
    FormsModule, ReactiveFormsModule,
    NgxSpinnerModule.forRoot({ type: 'ball-scale-multiple' })
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }


