import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { EnemyComponent } from "./enemy.component";
import {CharacterCardModule} from "../character-card/character-card.module";

@NgModule({
    imports: [CommonModule, BrowserModule, CharacterCardModule],
  exports: [EnemyComponent],
  declarations: [EnemyComponent],
  providers: [],
})
export class EnemyModule {}
