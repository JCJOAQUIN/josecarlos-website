import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { FooterComponent } from '../footer/footer';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, Navbar, FooterComponent],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class Shell {}

