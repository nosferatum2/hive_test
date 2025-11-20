export interface CoordModel {
  lon: number;
  lat: number;
}

export interface WeatherModel {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface MainModel {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
  sea_level: number;
  grnd_level: number;
}

export interface WindModel {
  speed: number;
  deg: number;
  gust: number;
}

export interface RainModel {
  [kay: string]: number;
}

export interface CloudsModel {
  all: number;
}

export interface SysModel {
  type: number;
  id: number;
  country: string;
  sunrise: Date;
  sunset: Date;
}

export interface WeatherItemModel {
  coord: CoordModel;
  weather: WeatherModel[];
  base: string;
  main: MainModel;
  visibility: number;
  wind: WindModel;
  rain: RainModel;
  clouds: CloudsModel;
  dt: Date;
  sys: SysModel;
  timezone: number;
  id: number;
  name: string;
  cod: number;
}
