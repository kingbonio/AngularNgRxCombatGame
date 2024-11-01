import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { EnemyComponent } from "./enemy.component";

@NgModule({
  imports: [CommonModule, BrowserModule],
  exports: [EnemyComponent],
  declarations: [EnemyComponent],
  providers: [],
})
export class EnemyModule {}
