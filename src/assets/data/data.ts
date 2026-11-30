import  { Drivers } from "../../types/drivers";
import { Driver, Team } from "../../types/main-types";
import { Teams } from "../../types/teams";

export interface standing {
    driver?: Driver;
    team?: Team;
    count: number;
    priority: number;
}


/// DRIVERS STANDINGS /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export const driversChampionshiop: standing[] = [
    {
        driver: Drivers.georgeRussell,
        count: 282,
        priority: 1
    },
    {
        driver: Drivers.kimiAntonelli,
        count: 427,
        priority: 1
    },
    {
        driver: Drivers.lewisHamilton,
        count: 275,
        priority: 2
    },
    {
        driver: Drivers.charlesLeclerc,
        count: 256,
        priority: 1
    },
    {
        driver: Drivers.landoNorris,
        count: 274,
        priority: 1
    },
    {
        driver: Drivers.oscarPiastri,
        count: 182,
        priority: 1
    },
    {
        driver: Drivers.maxVerstappen,
        count: 316,
        priority: 1
    },
    {
        driver: Drivers.isackHadjar,
        count: 126,
        priority: 1
    },
    {
        driver: Drivers.liamLawson,
        count: 91,
        priority: 1
    },
    {
        driver: Drivers.arvidLindblad,
        count: 38,
        priority: 1
    },
    {
        driver: Drivers.fernandoAlonso,
        count: 7,
        priority: 2
    },
    {
        driver: Drivers.lanceStroll,
        count: 0,
        priority: 2
    },
    {
        driver: Drivers.nicoHulkenberg,
        count: 14,
        priority: 1
    },
    {
        driver: Drivers.gabrielBortoleto,
        count: 15,
        priority: 1
    },
    {
        driver: Drivers.estebanOcon,
        count: 7,
        priority: 1
    },
    {
        driver: Drivers.oliverBearman,
        count: 23,
        priority: 1
    },
    {
        driver: Drivers.pierreGasly,
        count: 52,
        priority: 1
    },
    {
        driver: Drivers.francoColapinto,
        count: 35,
        priority: 1
    },
    {
        driver: Drivers.valtteriBottas,
        count: 0,
        priority: 3
    },
    {
        driver: Drivers.sergioPerez,
        count: 0,
        priority: 4
    },
    {
        driver: Drivers.carlosSainz,
        count: 11,
        priority: 3
    },
    {
        driver: Drivers.alexanderAlbon,
        count: 5,
        priority: 1
    },
]

/// CONSTRUCTORS STANDINGS /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
export const constructorsStandings: standing[] = [
    {
        team: Teams.alpine,
        count: 87,
        priority: 1
    },
    {
        team: Teams.astonMartin,
        count: 7,
        priority: 1
    },
    {
        team: Teams.audi,
        count: 29,
        priority: 1
    },
    {
        team: Teams.cadillac,
        count: 0,
        priority: 1
    },
    {
        team: Teams.ferrari,
        count: 531,
        priority: 1
    },
    {
        team: Teams.haas,
        count: 31,
        priority: 1
    },
    {
        team: Teams.mclaren,
        count: 456,
        priority: 2
    },
    {
        team: Teams.mercedes,
        count: 709,
        priority: 1
    },
    {
        team: Teams.racingBulls,
        count: 116,
        priority: 1
    },
    {
        team: Teams.redBull,
        count: 456,
        priority: 1
    },
    {
        team: Teams.williams,
        count: 16,
        priority: 1
    }
]

///// F1.5 CHAMPIONSHIP /////////////////////////////////////////////////////////////////////////////////////////////////////
export const f15standings: standing[] =  [
    {
        driver: Drivers.georgeRussell,
        count: 0,
        priority: 999999
    },
    {
        driver: Drivers.kimiAntonelli,
        count: 0,
        priority: 999999
    },
        {
        driver: Drivers.lewisHamilton,
        count: 0,
        priority: 999999
    },
    {
        driver: Drivers.charlesLeclerc,
        count: 0,
        priority: 999999
    },
    {
        driver: Drivers.landoNorris,
        count: 0,
        priority: 999999
    },
    {
        driver: Drivers.oscarPiastri,
        count: 0,
        priority: 999999
    },
    {
        driver: Drivers.maxVerstappen,
        count: 0,
        priority: 999999
    },
    {
        driver: Drivers.isackHadjar,
        count: 0,
        priority: 999999
    },
    {
        driver: Drivers.liamLawson,
        count: 91,
        priority: 1
    },
    {
        driver: Drivers.arvidLindblad,
        count: 38,
        priority: 1
    },
    {
        driver: Drivers.fernandoAlonso,
        count: 7,
        priority: 2
    },
    {
        driver: Drivers.lanceStroll,
        count: 0,
        priority: 2
    },
    {
        driver: Drivers.nicoHulkenberg,
        count: 14,
        priority: 1
    },
    {
        driver: Drivers.gabrielBortoleto,
        count: 15,
        priority: 1
    },
    {
        driver: Drivers.estebanOcon,
        count: 7,
        priority: 1
    },
    {
        driver: Drivers.oliverBearman,
        count: 23,
        priority: 1
    },
    {
        driver: Drivers.pierreGasly,
        count: 52,
        priority: 1
    },
    {
        driver: Drivers.francoColapinto,
        count: 35,
        priority: 1
    },
    {
        driver: Drivers.valtteriBottas,
        count: 0,
        priority: 3
    },
    {
        driver: Drivers.sergioPerez,
        count: 0,
        priority: 4
    },
    {
        driver: Drivers.carlosSainz,
        count: 11,
        priority: 3
    },
    {
        driver: Drivers.alexanderAlbon,
        count: 5,
        priority: 1
    },
]

//// LAP COUNT /////////////////////////////////////////////////////////////////////////

export const lapCount: standing[] = [
        {
        driver: Drivers.georgeRussell,
        count: 1239,
        priority: 1
    },
    {
        driver: Drivers.kimiAntonelli,
        count: 1323,
        priority: 1
    },
    {
        driver: Drivers.lewisHamilton,
        count: 1276,
        priority: 1
    },
    {
        driver: Drivers.charlesLeclerc,
        count: 1258,
        priority: 1
    },
    {
        driver: Drivers.landoNorris,
        count: 1191,
        priority: 1
    },
    {
        driver: Drivers.oscarPiastri,
        count: 1197,
        priority: 1
    },
    {
        driver: Drivers.maxVerstappen,
        count: 1161,
        priority: 1
    },
    {
        driver: Drivers.isackHadjar,
        count: 1043,
        priority: 1
    },
    {
        driver: Drivers.liamLawson,
        count: 1271,
        priority: 1
    },
    {
        driver: Drivers.arvidLindblad,
        count: 1160,
        priority: 1
    },
    {
        driver: Drivers.fernandoAlonso,
        count: 1027,
        priority: 1
    },
    {
        driver: Drivers.lanceStroll,
        count: 799,
        priority: 1
    },
    {
        driver: Drivers.nicoHulkenberg,
        count: 1158,
        priority: 1
    },
    {
        driver: Drivers.gabrielBortoleto,
        count: 1204,
        priority: 1
    },
    {
        driver: Drivers.estebanOcon,
        count: 1044,
        priority: 1
    },
    {
        driver: Drivers.oliverBearman,
        count: 1102,
        priority: 1
    },
    {
        driver: Drivers.pierreGasly,
        count: 1249,
        priority: 1
    },
    {
        driver: Drivers.francoColapinto,
        count: 1247,
        priority: 1
    },
    {
        driver: Drivers.valtteriBottas,
        count: 856,
        priority: 1
    },
    {
        driver: Drivers.sergioPerez,
        count: 1102,
        priority: 1
    },
    {
        driver: Drivers.carlosSainz,
        count: 1242,
        priority: 1
    },
    {
        driver: Drivers.alexanderAlbon,
        count: 1087,
        priority: 1
    },
]

///// SPRINT STANDINGS ///////////////////////////////////////////////////////////

export const sprintStandings: standing[] = [
        {
        driver: Drivers.georgeRussell,
        count: 34,
        priority: 1
    },
    {
        driver: Drivers.kimiAntonelli,
        count: 31,
        priority: 1
    },
    {
        driver: Drivers.lewisHamilton,
        count: 27,
        priority: 1
    },
    {
        driver: Drivers.charlesLeclerc,
        count: 34,
        priority: 2
    },
    {
        driver: Drivers.landoNorris,
        count: 33,
        priority: 1
    },
    {
        driver: Drivers.oscarPiastri,
        count: 21,
        priority: 1
    },
    {
        driver: Drivers.maxVerstappen,
        count: 20,
        priority: 1
    },
    {
        driver: Drivers.isackHadjar,
        count: 0,
        priority: 1
    },
    {
        driver: Drivers.liamLawson,
        count: 7,
        priority: 1
    },
    {
        driver: Drivers.arvidLindblad,
        count: 1,
        priority: 1
    },
    {
        driver: Drivers.fernandoAlonso,
        count: 0,
        priority: 1
    },
    {
        driver: Drivers.lanceStroll,
        count: 0,
        priority: 1
    },
    {
        driver: Drivers.nicoHulkenberg,
        count: 2,
        priority: 1
    },
    {
        driver: Drivers.gabrielBortoleto,
        count: 0,
        priority: 1
    },
    {
        driver: Drivers.estebanOcon,
        count: 0,
        priority: 1
    },
    {
        driver: Drivers.oliverBearman,
        count: 4,
        priority: 2
    },
    {
        driver: Drivers.pierreGasly,
        count: 2,
        priority: 2
    },
    {
        driver: Drivers.francoColapinto,
        count: 0,
        priority: 1
    },
    {
        driver: Drivers.valtteriBottas,
        count: 0,
        priority: 1
    },
    {
        driver: Drivers.sergioPerez,
        count: 0,
        priority: 1
    },
    {
        driver: Drivers.carlosSainz,
        count: 0,
        priority: 1
    },
    {
        driver: Drivers.alexanderAlbon,
        count: 0,
        priority: 1
    },
]
