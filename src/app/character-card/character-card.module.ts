import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { CharacterCardComponent } from "./character-card.component";

@NgModule({
  imports: [CommonModule, BrowserModule],
  exports: [CharacterCardComponent],
  declarations: [CharacterCardComponent],
  providers: [],
})
export class CharacterCardModule {}
