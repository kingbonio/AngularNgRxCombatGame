
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { StoreModule } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { gameReducer } from './state/game.reducer';
import { GameModule } from './game/game.module';
import {CharacterCardModule} from "./character-card/character-card.module";


@NgModule({
  imports: [CommonModule, BrowserModule, CharacterCardModule, GameModule, StoreModule.forRoot({}), StoreModule.forFeature('game', gameReducer)],
  declarations: [AppComponent],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
