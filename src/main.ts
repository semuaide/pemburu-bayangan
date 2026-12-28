import "./styles.css";
import { PemburuApp } from "./ui/app";

const canvas = document.getElementById("game") as HTMLCanvasElement;
const ui = document.getElementById("ui") as HTMLElement;

if (canvas && ui) {
  new PemburuApp(canvas, ui);
}
