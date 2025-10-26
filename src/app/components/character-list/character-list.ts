import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Dragonball,Character } from '../../services/dragonball';
//import { Observable } from 'rxjs';
import { CharacterDetail } from '../character-detail/character-detail';
//import { map } from 'rxjs/operators';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CommonModule, CharacterDetail],
  templateUrl: './character-list.html',
  styleUrl: './character-list.css',
})
export class CharacterList {

  private dbService = inject(Dragonball);

  //public characters$!: Observable<Character[]>;


  public characters: Character[] = [];
  public isLoading: boolean = true;

  //variable para guardar el personaje seleccionado (se debe iniciar en null)
  public selectedCharacterId: number | null = null;

  ngOnInit() {

    //this.characters$ = this.dbService.getCharacters();
    this.dbService.getCharacters().subscribe((chars) => {
      this.characters = chars;
      this.isLoading = false;//ocultamos el loading
    });

  }

  // metodo que se llamara al hacer clic en un personaje de la lista
  onSelectCharacter(character: Character): void {
    console.log('Personaje seleccionado:', character);
    this.selectedCharacterId = character.id;
  }


  // funcion para escuchar al componente hijo
  handleDelete(characterId: number): void {
    console.log('El padre ha recibido orden de eliminar el ID:', characterId);
    this.characters = this.characters.filter(char => char.id !== characterId);

    if (this.selectedCharacterId === characterId) {
      this.selectedCharacterId = null;
    }

    // 3. Actualizamos nuestro observable 'characters$'
    // Le "encadenamos" un nuevo 'pipe'.
    // this.characters$ = this.characters$.pipe(
    //   // 'map' transforma los datos. Recibe la lista (list)
    //   // y devuelve una nueva lista.
    //   map(list => 
    //     // 'filter' crea un nuevo array solo con los items
    //     // que cumplan la condición (que el id NO sea el del personaje a borrar).
    //     list.filter(char => char.id !== characterToDelete.id)
    //   )
    // );

    // // Filtra el array local (esto es más simple)
    // this.characters = this.characters.filter(char => char.id !== characterToDelete.id);
    // this.selectedCharacter = null;
    

    // 4. Ocultamos el detalle, ya que el personaje fue borrado.
    //this.selectedCharacter = null;
  }

  handleNameUpdate(updatedCharacter: Character): void {
    console.log('PADRE: Recibida actualización de nombre:', updatedCharacter.name);
    
    // Busca al personaje en el array 'characters' del padre
    const index = this.characters.findIndex(c => c.id === updatedCharacter.id);

    if (index !== -1) {
      // Actualiza el nombre en el array del padre
      this.characters[index].name = updatedCharacter.name;
    }
  }


}
