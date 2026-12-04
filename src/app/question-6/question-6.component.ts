import { Component } from '@angular/core';
import { Driver, Player } from '../../types/main-types';
import { players, getPlayerKey } from '../../types/players';
import { Drivers } from '../../types/drivers';
import { QuestionTitleComponent } from '../question-title/question-title.component';
import { PlayerIconComponent } from '../player-icon/player-icon.component';
import { DriverPhotoComponent } from '../driver-photo/driver-photo.component';
import { CommonModule } from '@angular/common';
import { questionScores, QuestionScore, fmtProvisional } from '../../assets/data/scores';

interface Question6Answer {
  player: Player;
  drivers: Driver[];
}

@Component({
  selector: 'app-question-6',
  standalone: true,
  templateUrl: './question-6.component.html',
  styleUrl: './question-6.component.scss',
  imports: [CommonModule, QuestionTitleComponent, PlayerIconComponent, DriverPhotoComponent],
})
export class Question6Component {
  allDrivers: Driver[] = Object.values(Drivers);
  removeDrivers: Driver[] = [Drivers.francoColapinto, Drivers.liamLawson, Drivers.lanceStroll];

  get displayedDrivers(): Driver[] {
    return this.allDrivers.filter((d) => !this.removeDrivers.includes(d));
  }

  podiumDrivers: Driver[] = [Drivers.georgeRussell, Drivers.kimiAntonelli, Drivers.charlesLeclerc, Drivers.lewisHamilton, Drivers.oscarPiastri, Drivers.landoNorris, Drivers.maxVerstappen, Drivers.isackHadjar];

  readonly fmtProvisional = fmtProvisional;

  getScore(player: Player): QuestionScore {
    return questionScores[6][getPlayerKey(player)];
  }

  fmt(n: number | null): string {
    if (n === null) return '';
    return n >= 0 ? `+${n}` : `${n}`;
  }

  readonly answers: Question6Answer[] = [
    {
      player: players.kundan,
      drivers: [
        Drivers.charlesLeclerc,
        Drivers.lewisHamilton,
        Drivers.oliverBearman,
        Drivers.landoNorris,
        Drivers.oscarPiastri,
        Drivers.georgeRussell,
        Drivers.kimiAntonelli,
        Drivers.maxVerstappen,
        Drivers.isackHadjar,
      ],
    },
    {
      player: players.anna,
      drivers: [
        Drivers.fernandoAlonso,
        Drivers.carlosSainz,
        Drivers.alexanderAlbon,
        Drivers.charlesLeclerc,
        Drivers.lewisHamilton,
        Drivers.oliverBearman,
        Drivers.landoNorris,
        Drivers.oscarPiastri,
        Drivers.georgeRussell,
        Drivers.kimiAntonelli,
        Drivers.maxVerstappen,
        Drivers.isackHadjar,
      ],
    },
    {
      player: players.jazz,
      drivers: [
        Drivers.fernandoAlonso,
        Drivers.nicoHulkenberg,
        Drivers.gabrielBortoleto,
        Drivers.sergioPerez,
        Drivers.charlesLeclerc,
        Drivers.lewisHamilton,
        Drivers.landoNorris,
        Drivers.oscarPiastri,
        Drivers.georgeRussell,
        Drivers.kimiAntonelli,
        Drivers.maxVerstappen,
        Drivers.isackHadjar,
      ],
    },
    {
      player: players.omar,
      drivers: [
        Drivers.alexanderAlbon,
        Drivers.nicoHulkenberg,
        Drivers.charlesLeclerc,
        Drivers.lewisHamilton,
        Drivers.oliverBearman,
        Drivers.landoNorris,
        Drivers.oscarPiastri,
        Drivers.georgeRussell,
        Drivers.kimiAntonelli,
        Drivers.maxVerstappen,
        Drivers.isackHadjar,
      ],
    },
    {
      player: players.joe,
      drivers: [
        Drivers.carlosSainz,
        Drivers.alexanderAlbon,
        Drivers.valtteriBottas,
        Drivers.charlesLeclerc,
        Drivers.lewisHamilton,
        Drivers.landoNorris,
        Drivers.oscarPiastri,
        Drivers.georgeRussell,
        Drivers.kimiAntonelli,
        Drivers.maxVerstappen,
      ],
    },
    {
      player: players.michael,
      drivers: [
        Drivers.carlosSainz,
        Drivers.charlesLeclerc,
        Drivers.lewisHamilton,
        Drivers.landoNorris,
        Drivers.oscarPiastri,
        Drivers.georgeRussell,
        Drivers.kimiAntonelli,
        Drivers.maxVerstappen,
      ],
    },
    {
      player: players.koli,
      drivers: [
        Drivers.pierreGasly,
        Drivers.carlosSainz,
        Drivers.alexanderAlbon,
        Drivers.nicoHulkenberg,
        Drivers.sergioPerez,
        Drivers.charlesLeclerc,
        Drivers.lewisHamilton,
        Drivers.landoNorris,
        Drivers.oscarPiastri,
        Drivers.georgeRussell,
        Drivers.kimiAntonelli,
        Drivers.arvidLindblad,
        Drivers.maxVerstappen,
        Drivers.isackHadjar,
      ],
    },
  ];
}
