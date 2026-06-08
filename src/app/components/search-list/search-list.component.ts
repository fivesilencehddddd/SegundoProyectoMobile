import { Component, OnInit, ViewChild, ElementRef, NO_ERRORS_SCHEMA } from '@angular/core';
import { RouterExtensions, NativeScriptFormsModule, NativeScriptCommonModule } from '@nativescript/angular';
import { Dialogs, View } from '@nativescript/core';
import { Item } from '../../models/item.model';
import { MinLengthDirective } from '../../directives/min-length.directive';

@Component({
    selector: 'ns-search-list',
    templateUrl: './search-list.component.html',
    standalone: true,
    imports: [
        NativeScriptCommonModule,
        NativeScriptFormsModule,
        MinLengthDirective
    ],
    schemas: [NO_ERRORS_SCHEMA]
})
export class SearchListComponent implements OnInit {
    @ViewChild('animateBtn', { static: false }) animateBtn!: ElementRef;
    
    searchQuery: string = '';
    newItemName: string = '';
    
    items: Item[] = [
        { id: 1, name: 'Componente Angular', category: 'Desarrollo', description: 'Estructura lógica de la UI usando TypeScript.' },
        { id: 2, name: 'Plugin NativeScript', category: 'Mobile', description: 'Módulos nativos para conectar hardware del teléfono.' },
        { id: 3, name: 'Flexbox Layout', category: 'Diseño', description: 'Sistema de alineación de elementos flexible en pantallas.' }
    ];
    filteredItems: Item[] = [];

    constructor(private routerExtensions: RouterExtensions) {}

    ngOnInit() {
        this.filteredItems = [...this.items];
    }

    onSearch() {
        this.filteredItems = this.items.filter(item => 
            item.name.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
    }

    goToDetail(id: number) {
        this.routerExtensions.navigate(['/detail', id], {
            transition: { name: 'slide', duration: 250 }
        });
    }

    refreshList(args: any) {
        const pullRefresh = args.object;
        setTimeout(() => {
            const randomId = Math.floor(Math.random() * 1000);
            const categories = ['Desarrollo', 'Mobile', 'Diseño', 'Testing'];
            const randomCategory = categories[Math.floor(Math.random() * categories.length)];
            
            this.items.push({
                id: randomId,
                name: `Módulo Aleatorio #${randomId}`,
                category: randomCategory,
                description: 'Instancia generada de forma dinámica por el servicio.'
            });
            this.onSearch();
            pullRefresh.refreshing = false;
        }, 1500);
    }

    showCategoryAction(item: Item, event: any) {
        event.stopPropagation();
        Dialogs.action({
            message: "Cambiar categoría del objeto subyacente:",
            cancelButtonText: "Cancelar",
            actions: ["Desarrollo", "Mobile", "Diseño", "Testing"]
        }).then(result => {
            if (result && result !== "Cancelar") {
                item.category = result;
            }
        });
    }

    onLongPress() {
        const button = <View>this.animateBtn.nativeElement;
        button.animate({
            backgroundColor: "#e74c3c",
            rotate: 360,
            duration: 700,
            iterations: 1
        }).then(() => {
            button.backgroundColor = "#3498db";
            button.rotate = 0;
        });
    }
}