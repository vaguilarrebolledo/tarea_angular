import { Component, EventEmitter, inject, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { Character, Dragonball, Transformation } from '../../services/dragonball';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { TransformationDetail} from '../transformation-detail/transformation-detail';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-character-detail',
  standalone: true,
  imports: [CommonModule, TransformationDetail, FormsModule],
  templateUrl: './character-detail.html',
  styleUrl: './character-detail.css',
})
export class CharacterDetail implements OnInit , OnChanges, OnDestroy{
  // propiedad de entrada para recibir el personaje seleccionado
  @Input() characterId: number | null = null;
  //Creamos el altavoz (Output)
  // Se llamara a 'onDelete' y emitira un ID'.
  @Output() onDelete = new EventEmitter<number>();
  @Output() onNameUpdate = new EventEmitter<Character>();
  
  // --- Propiedades Internas ---
  public character: Character | null = null;
  public isLoading: boolean = false;
  private characterSub?: Subscription; //Para guardar nuestra suscripción
  //Inyectando el servicio
  private dbService = inject(Dragonball);
  public selectedTransformationId: number | null = null;

  // --- MÉTODOS DEL CICLO DE VIDA ---

  constructor() {
    console.log('CONSTRUCTOR: El componente se está creando (datos aún no llegan).');
  }

  ngOnChanges(changes: SimpleChanges): void {
    
    console.log('HIJO (CharacterDetail) - ngOnChanges: ¡He recibido un ID!', changes);

    //Comprobamos si el 'characterId' cambió
    if (changes['characterId'] && this.characterId !== null) {
      // Si hay un ID, cargamos los datos
      this.loadCharacterDetails(this.characterId);
    }

    // Si el ID se vuelve null (porque el padre lo deselecciono), limpiamos
    if (this.characterId === null) {
      this.character = null;
    }
  }
  ngOnInit(): void {
    // 12. Se ejecuta UNA SOLA VEZ.
    console.log('NG_ON_INIT: El componente se ha inicializado.');
  }

  ngOnDestroy(): void {
    // 13. Se ejecuta al destruirse. ¡Crucial para limpiar!
    console.log('NG_ON_DESTROY: El componente se va a destruir. Limpiando suscripción...');
    this.characterSub?.unsubscribe();
  }


  // --- METODOS ---
  loadCharacterDetails(id: number): void {
    this.isLoading = true;
    this.character = null; // Limpia el personaje anterior
    //Limpiamos la suscripción ANTERIOR antes de crear una nueva
    this.characterSub?.unsubscribe();
    // Reseteamos el ID seleccionado al cargar un nuevo personaje
    this.selectedTransformationId = null;

    // 15. Hacemos la llamada a la API y guardamos la suscripción
    this.characterSub = this.dbService.getCharacterDetails(id).subscribe(data => {
      this.character = data;
      this.isLoading = false;
      console.log('Datos de personaje cargados:', data);
    });
  }

  //Creamos una funcion que se llama desde el boton eliminar
  onDeleteClick(): void {
    console.log('Emitiendo evento para eliminar:', this.character?.name);
    // 4. Comprobamos que 'character' no sea null y emitimos el evento
    // Enviamos el objeto 'character' completo al padre.
    if (this.characterId) {
      this.onDelete.emit(this.characterId);
    }
  }

  //NUEVO MÉTODO para manejar el clic en una transformación
  onSelectTransformation(transformation: Transformation): void {
    console.log('HIJO (CharacterDetail): Seleccionando transformación ->', transformation.name);
    this.selectedTransformationId = transformation.id; 
  }

  // Emite el objeto 'character' completo (con el nombre ya modificado por ngModel)
  notifyNameChange(): void {
    if (this.character) {
      console.log('HIJO: Notificando al padre del nuevo nombre:', this.character.name);
      // Emitimos el objeto 'character' completo, ya que [(ngModel)] lo actualizó
      this.onNameUpdate.emit(this.character);
    }
  }

}
