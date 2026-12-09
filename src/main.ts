import './styles/main.css';
import { GameEngine } from './game/gameEngine';

declare global {
  interface Window {
    __HJ_GAME__?: GameEngine;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__HJ_GAME__ = new GameEngine();
});
