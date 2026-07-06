import { EventEmitter, Component, Output } from '@angular/core';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
 users=['Arpita','Mayank','Ankita'];
 @Output() getUsers=new EventEmitter();

//  ngOnInit(){
//   this.getUsers.emit(this.users);
//  }

 loadData(){
  this.getUsers.emit(this.users);
 }
}
