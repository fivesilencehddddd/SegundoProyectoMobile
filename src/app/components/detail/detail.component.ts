import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions, NativeScriptCommonModule } from '@nativescript/angular';
import { Item } from '../../models/item.model';

@Component({
    selector: 'ns-detail',
    templateUrl: './detail.component.html',
    standalone: true,
    imports: [NativeScriptCommonModule],
    schemas: [NO_ERRORS_SCHEMA] 
})
export class DetailComponent implements OnInit {
    item?: Item; 
    
    private mockItems: Item[] = [
        { id: 1, name: 'Componente Angular', category: 'Desarrollo', description: 'Estructura lógica de la UI usando TypeScript.' },
        { id: 2, name: 'Plugin NativeScript', category: 'Mobile', description: 'Módulos nativos para conectar hardware del teléfono.' },
        { id: 3, name: 'Flexbox Layout', category: 'Diseño', description: 'Sistema de alineación de elementos flexible en pantallas.' }
    ];

    constructor(
        private route: ActivatedRoute,
        private routerExtensions: RouterExtensions
    ) {}

    ngOnInit() {
        const id = +this.route.snapshot.params['id'];
        this.item = this.mockItems.find(i => i.id === id) || {
            id: id,
            name: `Módulo Aleatorio #${id}`,
            category: 'General',
            description: 'Instancia generada de forma dinámica por el servicio.'
        };
    }

    goBack() {
        this.routerExtensions.backToPreviousPage();
    }
}