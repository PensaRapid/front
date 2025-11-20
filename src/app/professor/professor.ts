// src/app/professor/professor.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-professor',
  templateUrl: './professor.component.html',
  styleUrls: ['./professor.component.scss']
})
export class ProfessorComponent {
  nomeProfessor: string = "Rodrigo Ximenes";
  disciplina: string = "Laboratório de Frontend";
  contadorCliques: number = 0;

  mostrarBoasVindas() {
    alert("Bem-vindo! Professor " + this.nomeProfessor + " - " + this.disciplina);
  }

  contarClique() {
    this.contadorCliques = this.contadorCliques + 1;
  }
}