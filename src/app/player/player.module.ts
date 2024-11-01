import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { PlayerComponent } from "./player.component";

@NgModule({
  imports: [CommonModule, BrowserModule],
  exports: [PlayerComponent],
  declarations: [PlayerComponent],
  providers: [],
})
export class PlayerModule {}
