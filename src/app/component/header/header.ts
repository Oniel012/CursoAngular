import { Component, EventEmitter, input, Input, output, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {


  //enviar datos del padre al hijo
 //@Input()
 //data: any = []
 //versiones mas antiguas

//versiones mas nuevas
 data = input<string[]>()

 //enviar datos del hijo al padre usando eventos personalizados

 msg : string = "Mensaje desde el hijo";
 //@Output()
 //event : EventEmitter<any> = new EventEmitter<any>

 // lo mismo pero para versiones de angular 18+
 event = output<any>();

  sendMsg(){
    this.event.emit(this.msg);
  }
 
}
