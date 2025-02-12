import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { GameComponent } from "./game.component";
import {CharacterCardModule} from "../character-card/character-card.module";

@NgModule({
    imports: [CommonModule, BrowserModule, CharacterCardModule],
  exports: [GameComponent],
  declarations: [GameComponent],
  providers: [],
})
export class GameModule {}
