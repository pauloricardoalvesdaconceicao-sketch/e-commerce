import { Component } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
@Component({
  selector: 'app-produto',
  imports: [UpperCasePipe],
  templateUrl: './produto.html',
  styleUrl: './produto.css',
})
// Adicionando a classe Produto com as propriedades produto, preço e controle de exibição.
export class Produto {
  produto = 'Notebook Gamer';
  Preco = 5000;
  mostrarProduto = true;
  mostrarpreco = true;
produtos =[
    {nome: 'teclado',preco:49.99},
    {nome: 'mouse',preco:149.99},
    {nome: 'Mouse',preco:129.99}
  ];
 }
