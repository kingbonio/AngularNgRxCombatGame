
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { StoreModule } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { gameReducer } from './state/game.reducer';
import { GameComponent } from './game/game.component';
import { EnemyComponent } from './enemy/enemy.component';
import { PlayerComponent } from './player/player.component';


@NgModule({
  imports: [CommonModule, BrowserModule, StoreModule.forRoot({}), StoreModule.forFeature('game', gameReducer)],
  declarations: [AppComponent, GameComponent, EnemyComponent, PlayerComponent],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
