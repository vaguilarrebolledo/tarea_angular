import { Component, inject, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { Dragonball,Transformation } from '../../services/dragonball';
import { CommonModule } from '@angular/common'; 
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-transformation-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './transformation-detail.html',
  styleUrl: './transformation-detail.css'
})
export class TransformationDetail implements OnChanges, OnDestroy {

  //Recibe la transformación desde su padre (character-detail)
  @Input() transformationId: number | null = null;

  // --- PROPIEDADES INTERNAS ---
  public transformation: Transformation | null = null;
  public isLoading: boolean = false;
  private transformationSub?: Subscription;

  // 4. Inyecta el servicio
  private dbService = inject(Dragonball);
  constructor() { }



  

  ngOnChanges(changes: SimpleChanges): void {
    console.log('NIETO (TransformationDetail) - ngOnChanges: ¡He recibido un ID!', changes);

    // 5. Comprueba si el 'transformationId' cambió y no es nulo
    if (changes['transformationId'] && this.transformationId !== null) {
      this.loadTransformationDetails(this.transformationId);
    }

    // 6. Si el ID se vuelve nulo (porque se seleccionó otro personaje), limpia
    if (this.transformationId === null) {
      this.transformation = null;
    }
  }

  // 7. Método para cargar los datos
  loadTransformationDetails(id: number): void {
    this.isLoading = true;
    this.transformation = null; // Limpia la transformación anterior

    // 8. Limpia la suscripción anterior si existe
    this.transformationSub?.unsubscribe();

    // 9. Llama al NUEVO método del servicio
    this.transformationSub = this.dbService.getTransformationDetails(id).subscribe(data => {
      console.log('NIETO: Datos de transformación cargados:', data);
      this.transformation = data;
      this.isLoading = false;
    });
  }

  ngOnDestroy(): void {
    // 10. Limpia la suscripción cuando el componente se destruye
    console.log('NIETO (TransformationDetail): Componente destruido. Limpiando...');
    this.transformationSub?.unsubscribe();
  }

}