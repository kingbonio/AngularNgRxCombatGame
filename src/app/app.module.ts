
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { StoreModule } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { gameReducer } from './state/game.reducer';
import { GameComponent } from './game.component';


@NgModule({
  imports: [CommonModule, BrowserModule, StoreModule.forRoot({}), StoreModule.forFeature('game', gameReducer)],
  declarations: [AppComponent, GameComponent],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
