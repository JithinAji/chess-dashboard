export interface PlayerProfile {
  player_id: number
  '@id': string
  url: string
  username: string
  name?: string
  avatar?: string
  title?: string
  followers: number
  country?: string
  location?: string
  last_online: number
  joined: number
  status: string
  is_streamer?: boolean
  verified?: boolean
  twitch_url?: string
  league?: string
}

export interface PlayerRatingRecord {
  last?: {
    rating: number
    date?: number
    rd?: number
  }
  best?: {
    rating: number
    date?: number
    game?: string
  }
  record?: {
    win?: number
    loss?: number
    draw?: number
  }
}

export interface PlayerStats {
  chess_rapid?: PlayerRatingRecord
  chess_blitz?: PlayerRatingRecord
  chess_bullet?: PlayerRatingRecord
  chess_daily?: PlayerRatingRecord
}

export interface GameArchives {
  archives: string[]
}

export interface GamePlayer {
  rating: number
  result: string
  '@id': string
  username: string
  uuid?: string
}

export interface Game {
  url: string
  pgn?: string
  time_control: string
  end_time: number
  rated: boolean
  tcn?: string
  uuid: string
  initial_setup?: string
  fen?: string
  time_class: string
  rules: string
  white: GamePlayer
  black: GamePlayer
  eco?: string
  accuracies?: {
    white?: number
    black?: number
  }
}

export interface MonthlyGames {
  games: Game[]
}
